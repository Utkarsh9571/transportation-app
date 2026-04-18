const mongoose = require('mongoose');

const loadSchema = new mongoose.Schema({
  transporterId: { type: String, required: true },
  pickup: { type: String, required: true },
  drop: { type: String, required: true },
  price: { type: String, required: true },
  weight: { type: String, required: true },
  status: { type: String, default: 'open' },
  bids: [{
    driverId: { type: String, required: true },
    amount: { type: String, required: true }
  }],
  selectedDriver: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Load', loadSchema);
