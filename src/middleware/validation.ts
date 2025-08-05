import { Request, Response, NextFunction } from "express";

const validColors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "brown",
];

export const validateTask = (
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {
  const { title, color } = req.body;

  // Validate title
  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ error: "Title is required and must be a string" });
  }

  if (title.trim().length < 3) {
    return res
      .status(400)
      .json({ error: "Title must be at least 3 characters long" });
  }

  if (title.trim().length > 255) {
    return res
      .status(400)
      .json({ error: "Title must be less than 255 characters" });
  }

  // Validate color
  if (!color || typeof color !== "string") {
    return res
      .status(400)
      .json({ error: "Color is required and must be a string" });
  }

  if (!validColors.includes(color)) {
    return res.status(400).json({
      error: "Invalid color. Must be one of: " + validColors.join(", "),
    });
  }

  // Sanitize data
  req.body.title = title.trim();
  req.body.color = color.trim();

  next();
};
