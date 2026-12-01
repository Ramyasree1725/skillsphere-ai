import { Request, Response, Router } from "express";

export const interviewRouter = Router();

const INTERVIEW_QUESTIONS = [
  {
    id: "int-1",
    category: "Technical",
    question: "Explain how JWT authentication works and how you protect refresh tokens.",
  },
  {
    id: "int-2",
    category: "HR",
    question: "Tell me about a time you resolved a difficult conflict or deadline in a team project.",
  },
  {
    id: "int-3",
    category: "Coding",
    question: "How would you detect a cycle in a linked list in O(1) extra space?",
  },
];

interviewRouter.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, questions: INTERVIEW_QUESTIONS });
});
