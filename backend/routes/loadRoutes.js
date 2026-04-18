const express = require('express');
const router = express.Router();
const Load = require('../models/Load');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all load routes
router.use(authMiddleware);

// GET all loads
router.get('/', async (req, res) => {
  try {
    const { role, id: userId } = req.user;
    console.log(`[API] GET /loads - role: ${role}, userId: ${userId}`);
    
    let query = {};
    
    if (role === 'driver') {
      query = { $or: [{ status: 'open' }, { selectedDriver: userId }] };
    } else if (role === 'transporter') {
      query = { transporterId: userId };
    }

    const loads = await Load.find(query).sort({ createdAt: -1 });
    res.json(loads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE new load
router.post('/create', async (req, res) => {
  if (req.user.role !== 'transporter') {
    return res.status(403).json({ message: 'Only transporters can create loads' });
  }

  const transporterId = req.user.id;
  const { pickup, drop, price, weight } = req.body;
  const load = new Load({
    transporterId,
    pickup,
    drop,
    price,
    weight
  });

  try {
    const newLoad = await load.save();
    console.log(`[API] Created load: ${newLoad._id} by transporter: ${transporterId}`);
    res.status(201).json(newLoad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ADD bid
router.post('/bid/:id', async (req, res) => {
  if (req.user.role !== 'driver') {
    return res.status(403).json({ message: 'Only drivers can place bids' });
  }

  try {
    const load = await Load.findById(req.params.id);
    if (!load) return res.status(404).json({ message: 'Load not found' });
    if (load.status !== 'open') return res.status(400).json({ message: 'This load is no longer open for bids' });

    const driverId = req.user.id;
    const { amount } = req.body;
    
    // Prevent duplicate bids from same driver
    const alreadyBid = load.bids.some(bid => bid.driverId === driverId);
    if (alreadyBid) {
      return res.status(400).json({ message: 'You have already placed a bid on this load' });
    }

    load.bids.push({ driverId, amount });
    
    const updatedLoad = await load.save();
    console.log(`[API] Added bid: ${amount} by driver: ${driverId} to load: ${load._id}`);
    res.json(updatedLoad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// SELECT driver (set status = "assigned")
router.post('/select/:id', async (req, res) => {
  if (req.user.role !== 'transporter') {
    return res.status(403).json({ message: 'Only transporters can select drivers' });
  }

  try {
    const { driverId } = req.body;
    const load = await Load.findById(req.params.id);
    if (!load) return res.status(404).json({ message: 'Load not found' });

    if (load.transporterId !== req.user.id) {
      return res.status(403).json({ message: 'You can only select drivers for your own loads' });
    }

    load.selectedDriver = driverId;
    load.status = 'assigned';
    
    const updatedLoad = await load.save();
    console.log(`[API] Selected driver: ${driverId} for load: ${load._id}`);
    res.json(updatedLoad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// START TRIP (set status = "in_progress")
router.post('/start/:id', async (req, res) => {
  if (req.user.role !== 'driver') {
    return res.status(403).json({ message: 'Only drivers can start trips' });
  }

  try {
    const load = await Load.findById(req.params.id);
    if (!load) return res.status(404).json({ message: 'Load not found' });

    if (load.selectedDriver !== req.user.id) {
      return res.status(403).json({ message: 'You are not assigned to this trip' });
    }
    
    if (load.status !== 'assigned') {
       return res.status(400).json({ message: 'Only assigned trips can be started' });
    }

    load.status = 'in_progress';
    
    const updatedLoad = await load.save();
    console.log(`[API] Started load: ${load._id}`);
    res.json(updatedLoad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// MARK AS COMPLETED
router.post('/complete/:id', async (req, res) => {
  if (req.user.role !== 'driver') {
    return res.status(403).json({ message: 'Only drivers can complete trips' });
  }

  try {
    const load = await Load.findById(req.params.id);
    if (!load) return res.status(404).json({ message: 'Load not found' });

    if (load.selectedDriver !== req.user.id) {
      return res.status(403).json({ message: 'You are not assigned to this trip' });
    }

    if (load.status !== 'in_progress') {
       return res.status(400).json({ message: 'Only in-progress trips can be completed' });
    }

    load.status = 'completed';
    
    const updatedLoad = await load.save();
    console.log(`[API] Completed load: ${load._id}`);
    res.json(updatedLoad);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
