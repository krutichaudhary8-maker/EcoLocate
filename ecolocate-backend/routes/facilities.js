import { Router } from 'express';
import Facility from '../models/Facility.js';
import { requireAuth } from '../middleware/auth.js';   // 👈 naya import


const router = Router();

// POST /api/facilities
// Used by the Provider Web App. Creates a new facility as PENDING.
// We deliberately ignore any verificationStatus the client might send.
router.post('/', async (req, res) => {
  try {
    const {
      name,
      address,
      city,
      latitude,
      longitude,
      phone,
      openingHours,
      acceptedDevices,
    } = req.body;

    if (!name || !address || !city || !phone || !openingHours) {
      return res.status(400).json({ message: 'Missing required facility fields.' });
    }
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      return res.status(400).json({ message: 'latitude and longitude must be numbers.' });
    }

    const facility = await Facility.create({
      name,
      address,
      city,
      latitude,
      longitude,
      phone,
      openingHours,
      acceptedDevices: Array.isArray(acceptedDevices) ? acceptedDevices : [],
      verificationStatus: 'PENDING', // always, regardless of what the client sent
    });

    res.status(201).json(facility);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not create facility.' });
  }
});

// GET /api/facilities
// Used by the Consumer Mobile App. Returns only APPROVED facilities.
router.get('/', async (req, res) => {
  try {
    const facilities = await Facility.find({ verificationStatus: 'APPROVED' });
    res.json(facilities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch facilities.' });
  }
});

// GET /api/facilities/pending
// Used by the Admin Panel. Returns only PENDING facilities.
router.get('/pending', requireAuth, async (req, res) => {
  try {
    const facilities = await Facility.find({ verificationStatus: 'PENDING' });
    res.json(facilities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch pending facilities.' });
  }
});

// GET /api/facilities/all
// Used by the Admin Panel ("All" tab). Returns every facility regardless of status.
// IMPORTANT: this route must come BEFORE any '/:id'-style routes if you add them later,
// otherwise Express will try to treat "all" as an :id param.
router.get('/all', requireAuth, async (req, res) => {
  try {
    const facilities = await Facility.find({});
    res.json(facilities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not fetch all facilities.' });
  }
});

// PATCH /api/facilities/:id/approve
// Used by the Admin Panel. PENDING -> APPROVED.
router.patch('/:id/approve', requireAuth, async (req, res) => {
  try {
    const facility = await Facility.findByIdAndUpdate(
      req.params.id,
      { verificationStatus: 'APPROVED' },
      { new: true }
    );
    if (!facility) return res.status(404).json({ message: 'Facility not found.' });
    res.json(facility);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not approve facility.' });
  }
});

// PATCH /api/facilities/:id/reject
// Used by the Admin Panel. PENDING -> REJECTED.
router.patch('/:id/reject', requireAuth, async (req, res) => {
  try {
    const facility = await Facility.findByIdAndUpdate(
      req.params.id,
      { verificationStatus: 'REJECTED' },
      { new: true }
    );
    if (!facility) return res.status(404).json({ message: 'Facility not found.' });
    res.json(facility);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not reject facility.' });
  }
});


export default router;