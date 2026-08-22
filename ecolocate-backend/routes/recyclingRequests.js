import { Router } from 'express';
import RecyclingRequest from '../models/RecyclingRequest.js';
import User from '../models/User.js';
import { requireUserAuth } from '../middleware/userAuth.js';
import { requireAuth } from '../middleware/auth.js'; // admin auth, already exists

const router = Router();

// Simple starting-point reward table by device type.
// Admin can override the actual reward when approving.
const REWARD_TABLE = {
  smartphone: 50,
  laptop: 250,
  battery: 20,
  other: 30,
};
// Condition affects how much of a device's material/resale value is
// actually recoverable. Keeps the reward formula transparent instead of
// a flat guess, without claiming exact material quantities.
const CONDITION_MULTIPLIER = {
  Good: 1.0,
  Fair: 0.75,
  'Not working': 0.5,
};

function calculateEstimatedReward(deviceType, condition) {
  const base = REWARD_TABLE[deviceType] || REWARD_TABLE.other;
  const multiplier = CONDITION_MULTIPLIER[condition] ?? 0.75;
  return Math.round(base * multiplier);
}

// POST /api/recycling-requests — consumer submits a device for recycling
router.post('/', requireUserAuth, async (req, res) => {
  try {
    const {
      facility,
      deviceType,
      brand,
      model,
      condition,
      pickupAddress,
      preferredPickupDate,
      contactNumber,
      additionalInstructions,
    } = req.body;

    if (!facility || !deviceType) {
      return res.status(400).json({ message: 'facility and deviceType are required.' });
    }

    const estimatedReward = calculateEstimatedReward(deviceType, condition);

    const request = await RecyclingRequest.create({
      user: req.userId,
      facility,
      deviceType,
      brand,
      model,
      condition,
      estimatedReward,
      pickupAddress,
      preferredPickupDate,
      contactNumber,
      additionalInstructions,
    });

    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not submit recycling request.' });
  }
});

// GET /api/recycling-requests/mine — logged-in consumer's own requests
router.get('/mine', requireUserAuth, async (req, res) => {
  try {
    const requests = await RecyclingRequest.find({ user: req.userId })
      .populate('facility', 'name city')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch your requests.' });
  }
});

// GET /api/recycling-requests/pending — admin only
router.get('/pending', requireAuth, async (req, res) => {
  try {
    const requests = await RecyclingRequest.find({ status: 'PENDING' })
      .populate('user', 'username email')
      .populate('facility', 'name city')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch pending requests.' });
  }
});

// GET /api/recycling-requests/all — admin only
router.get('/all', requireAuth, async (req, res) => {
  try {
    const requests = await RecyclingRequest.find({})
      .populate('user', 'username email')
      .populate('facility', 'name city')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch requests.' });
  }
});

// PATCH /api/recycling-requests/:id/approve — admin verifies recycling happened
router.patch('/:id/approve', requireAuth, async (req, res) => {
  try {
    const request = await RecyclingRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found.' });

    const actualReward = req.body.actualReward ?? request.estimatedReward;

    request.status = 'APPROVED';
    request.actualReward = actualReward;
    await request.save();

    await User.findByIdAndUpdate(request.user, {
      $inc: { ecoPoints: actualReward, devicesRecycled: 1 },
    });

    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not approve request.' });
  }
});

// PATCH /api/recycling-requests/:id/reject — admin only
router.patch('/:id/reject', requireAuth, async (req, res) => {
  try {
    const request = await RecyclingRequest.findByIdAndUpdate(
      req.params.id,
      { status: 'REJECTED' },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: 'Request not found.' });
    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not reject request.' });
  }
});

export default router;