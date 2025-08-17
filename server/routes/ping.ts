import { RequestHandler } from "express";

export const handlePing: RequestHandler = (req, res) => {
  const message = process.env.PING_MESSAGE || "pong";
  res.json({ message });
};