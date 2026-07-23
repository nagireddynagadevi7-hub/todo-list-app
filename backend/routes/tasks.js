const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Get all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// Add task
router.post("/", async (req, res) => {
    try {
        const task = new Task({
            title: req.body.title,
            dueDate: req.body.dueDate,
            dueTime: req.body.dueTime,
            priority: req.body.priority
        });

        await task.save();

        res.json(task);

    } catch (err) {

        console.error(err);

        res.status(500).json({ error: err.message });

    }
});

// Update task
router.put("/:id", async (req, res) => {

    try {

        const task = await Task.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json(task);

    } catch (err) {

        console.error(err);

        res.status(500).json({ error: err.message });

    }

});

// Delete task

router.delete("/:id", async (req, res) => {

    try {

        await Task.findByIdAndDelete(req.params.id);

        res.json({ message: "Deleted" });

    } catch (err) {

        console.error(err);

        res.status(500).json({ error: err.message });

    }

});

module.exports = router;