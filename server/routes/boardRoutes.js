const express = require("express");
const Board = require("../models/Board");

const router = express.Router();

/* CREATE BOARD */
router.post("/", async (req, res) => {
  const { name, userId } = req.body;
  const board = await Board.create({ name, userId });
  res.json(board);
});

/* GET ALL BOARDS */
router.get("/:userId", async (req, res) => {
  const boards = await Board.find({ userId: req.params.userId });
  res.json(boards);
});

/* UPDATE BOARD */
router.put("/:id", async (req, res) => {
  const updated = await Board.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(updated);
});

/* DELETE BOARD */
router.delete("/:id", async (req, res) => {
  await Board.findByIdAndDelete(req.params.id);
  res.json({ message: "Board deleted" });
});

module.exports = router;
