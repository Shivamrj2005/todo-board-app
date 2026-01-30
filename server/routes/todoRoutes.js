const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

/* CREATE TODO */
router.post("/", async (req, res) => {
  const todo = await Todo.create(req.body);
  res.json(todo);
});

/* GET TODOS BY BOARD */
router.get("/:boardId", async (req, res) => {
  const todos = await Todo.find({ boardId: req.params.boardId });
  res.json(todos);
});

/* UPDATE TODO */
router.put("/:id", async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(updated);
});

/* DELETE TODO */
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

module.exports = router;
