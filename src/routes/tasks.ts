import express from "express";
import { validateTask } from "../middleware/validation";
import { prisma } from "../lib/prisma";

const router = express.Router();

// GET /api/tasks - Get all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// POST /api/tasks - Create a new task
router.post("/", validateTask, async (req, res) => {
  try {
    const { title, color } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        color,
        completed: false,
      },
    });

    return res.status(201).json(task);
  } catch (error) {
    console.error("Error creating task:", error);
    return res.status(500).json({ error: "Failed to create task" });
  }
});

// PUT /api/tasks/:id - Update a task
router.put("/:id", validateTask, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, color, completed } = req.body;

    const task = await prisma.task.update({
      where: { id },
      data: {
        title,
        color,
        completed: completed ?? false,
      },
    });

    return res.json(task);
  } catch (error) {
    console.error("Error updating task:", error);
    if (
      error instanceof Error &&
      error.message.includes("Record to update not found")
    ) {
      return res.status(404).json({ error: "Task not found" });
    } else {
      return res.status(500).json({ error: "Failed to update task" });
    }
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.task.delete({
      where: { id },
    });

    return res.status(204).send();
  } catch (error) {
    console.error("Error deleting task:", error);
    if (
      error instanceof Error &&
      error.message.includes("Record to delete does not exist")
    ) {
      return res.status(404).json({ error: "Task not found" });
    } else {
      return res.status(500).json({ error: "Failed to delete task" });
    }
  }
});

// PATCH /api/tasks/:id/toggle - Toggle task completion
router.patch("/:id/toggle", async (req, res) => {
  try {
    const { id } = req.params;

    const currentTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!currentTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        completed: !currentTask.completed,
      },
    });

    return res.json(task);
  } catch (error) {
    console.error("Error toggling task:", error);
    return res.status(500).json({ error: "Failed to toggle task" });
  }
});

export default router;
