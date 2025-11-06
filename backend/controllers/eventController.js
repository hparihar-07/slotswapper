import Event from "../models/Event.js";

export const getMyEvents = async (req, res) => {
  const events = await Event.find({ userId: req.user.id });
  res.json(events);
};

export const createEvent = async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, userId: req.user.id });
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateEvent = async (req, res) => {
  const event = await Event.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  res.json(event);
};

export const deleteEvent = async (req, res) => {
  await Event.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ message: "Deleted successfully" });
};

export const toggleSwappable = async (req, res) => {
  const event = await Event.findOne({ _id: req.params.id, userId: req.user.id });
  if (!event) return res.status(404).json({ message: "Event not found" });

  event.status = event.status === "SWAPPABLE" ? "BUSY" : "SWAPPABLE";
  await event.save();

  res.json(event);
};
