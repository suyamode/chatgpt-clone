import db from "../../../../db/db.config.js";
import { GoogleGenAI } from "@google/genai";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const createGeminiClient = () => {
  if (!GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is not defined in the environment variables",
    );
  }
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
};

export async function createConversationService(question) {
  try {
    //--- Validate the question input
    if (!question || !question.trim()) {
      const error = new Error("Question is required");
      error.statusCode = 400;
      throw error;
    }

    //--- Fetch recent history (the new question is not in the DB yet, so it won't be duplicated)
    const historyRows = await getRecentConversationRows(5);

    //--- Generate the assistant's answer FIRST using Gemini Chats API.
    //--- If this fails, nothing has been saved, so no unanswered question is left in the DB.
    const { text, totalTokens, model } = await generateAssistantAnswer({
      historyRows,
      question,
    });

    //--- Gemini succeeded, so now save the user's question and grab its ID
    const [userResult] = await db.execute(
      "INSERT INTO conversations (role, content) VALUES (?, ?)",
      ["user", question],
    );
    const userMessageId = userResult.insertId;

    //--- Save the assistant's response to the database and grab its ID
    const [assistantResult] = await db.execute(
      "INSERT INTO conversations (role, content, token_count) VALUES (?, ?, ?)",
      ["assistant", text, totalTokens || 0],
    );
    const assistantMessageId = assistantResult.insertId;

    //--- Fetch both records from the database
    const userConversation = await getMessageById(userMessageId);
    const assistantConversation = await getMessageById(assistantMessageId);

    //--- Return both messages and metadata
    return {
      user: userConversation,
      assistant: assistantConversation,
      model,
      totalTokens,
    };
  } catch (error) {
    throw error;
  }
}
const getRecentConversationRows = async (limit = 5) => {
  const normalizedLimit = parseInt(limit, 10);
  const safeLimit =
    !Number.isSafeInteger(normalizedLimit) || normalizedLimit <= 0
      ? 20
      : normalizedLimit;

  const [rows] = await db.execute(
    `SELECT id, role, content, created_at FROM conversations ORDER BY id DESC LIMIT ${safeLimit}`,
  );

  return rows.reverse();
};

export async function getConversationService(limit = 20) {
  return getRecentConversationRows(limit);
}

export async function generateAssistantAnswer({ historyRows, question }) {
  try {
    //--- Create a Gemini client instance using the helper function createGeminiClient
    const client = createGeminiClient();
    //--- Format the conversation history for Gemini Chats API
    const formattedHistory = historyRows.map((row) => ({
      role: row.role === "assistant" ? "model" : "user",
      parts: [{ text: row.content }],
    }));
    //--- Create a chat session with the Gemini model and send the user's question
    const chat = client.chats.create({
      model: GEMINI_MODEL,
      history: formattedHistory,
      config: {
        maxOutputTokens: 1024,
        temperature: 0.7,
      },
    });
    //--- Send the user's question to the Gemini model and get the response
    const result = await chat.sendMessage({ message: question });

    //--- Extract token count correctly from usageMetadata
    const totalTokens = result.usageMetadata?.totalTokenCount || 0;

    return {
      text: result.text,
      totalTokens: totalTokens,
      model: GEMINI_MODEL,
    };
  } catch (error) {
    //--- Log the real reason (error.cause shows things like ETIMEDOUT / ECONNRESET / ENOTFOUND)
    console.error("Gemini error:", error.message, error.cause);
    throw error;
  }
}
const getMessageById = async (messageId) => {
  const [rows] = await db.execute(
    "SELECT id, role, content, created_at FROM conversations WHERE id = ? LIMIT 1",
    [messageId],
  );
  if (!rows[0]) {
    const error = new Error(`Message with ID ${messageId} not found`);
    error.statusCode = 404;
    throw error;
  }
  return {
    id: rows[0].id,
    role: rows[0].role,
    content: rows[0].content,
    created_at: rows[0].created_at,
  };
};
