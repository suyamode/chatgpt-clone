import {
  createConversationService,
  getConversationService,
} from "../service/chat.service.js";

export async function createConversationController(req, res, next) {
  try {
    const { question } = req.body;
    const result = await createConversationService(question);
    res.status(201).send({
      success: true,
      data: result,
      message: "Conversation created successfully",
    });
  } catch (error) {
    next(error);
  }
}
export async function getConversationController(req, res, next) {
  try {
    const { limit } = req.params;
    const result = await getConversationService(limit);
    res.status(200).send({
      success: true,
      data: result,
      message: "Conversations retrieved successfully",
    });
  } catch (error) {
    next(error);
  }
}
