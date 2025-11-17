const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Event = require('../models/Event');

// CREATE EVENT
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, date, venue, capacity, tags } = req.body;
    if (!title || !date) {
      return res.status(400).json({ msg: "Title and date are required" });
    }

    const event = new Event({
      title,
      description,
      date: new Date(date),
      venue,
      capacity,
      tags,
      attendees: [],
      createdBy: req.user.id
    });

    await event.save();
    res.json(event);

  } catch (err) {
    console.error("EVENT CREATE ERROR:", err);
    res.status(500).send("Server error");
  }
});

// LIST EVENTS
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json({ events });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
