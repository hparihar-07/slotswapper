import Event from "../models/Event.js";
import SwapRequest from "../models/SwapRequest.js";

export const getSwappableSlots = async (req, res) => {
  const slots = await Event.find({ status: "SWAPPABLE", userId: { $ne: req.user.id } });
  res.json(slots);
};

export const requestSwap = async (req, res) => {
  const { mySlotId, theirSlotId } = req.body;
  const mySlot = await Event.findById(mySlotId);
  const theirSlot = await Event.findById(theirSlotId);

  if (!mySlot || !theirSlot)
    return res.status(404).json({ message: "Slot not found" });

  if (mySlot.status !== "SWAPPABLE" || theirSlot.status !== "SWAPPABLE")
    return res.status(400).json({ message: "One or both slots unavailable" });

  const swap = await SwapRequest.create({
    requesterId: req.user.id,
    receiverId: theirSlot.userId,
    mySlotId,
    theirSlotId,
  });

  mySlot.status = "SWAP_PENDING";
  theirSlot.status = "SWAP_PENDING";
  await mySlot.save();
  await theirSlot.save();

  res.status(201).json(swap);
};

export const respondToSwap = async (req, res) => {
  const { accept } = req.body;
  const swap = await SwapRequest.findById(req.params.id);
  if (!swap) return res.status(404).json({ message: "Swap not found" });

  const mySlot = await Event.findById(swap.theirSlotId);
  const requesterSlot = await Event.findById(swap.mySlotId);

  if (accept) {
    const tempUser = mySlot.userId;
    mySlot.userId = requesterSlot.userId;
    requesterSlot.userId = tempUser;

    mySlot.status = "BUSY";
    requesterSlot.status = "BUSY";
    swap.status = "ACCEPTED";

    await mySlot.save();
    await requesterSlot.save();
    await swap.save();
  } else {
    mySlot.status = "SWAPPABLE";
    requesterSlot.status = "SWAPPABLE";
    swap.status = "REJECTED";

    await mySlot.save();
    await requesterSlot.save();
    await swap.save();
  }

  res.json(swap);
};

export const getSwapRequests = async (req, res) => {
  const swaps = await SwapRequest.find({
    $or: [{ requesterId: req.user.id }, { receiverId: req.user.id }],
  })
    .populate("mySlotId")
    .populate("theirSlotId");
  res.json(swaps);
};
