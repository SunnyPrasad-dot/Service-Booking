let router = require('express').Router();
let auth = require('../middleware/authMiddleware');
let role = require('../middleware/roleMiddleware');
let {
  createBooking,
  getBookings,
  updateBooking,
  cancelBooking,
  approveBooking,
  rejectBooking,
  deleteBooking
} = require('../controllers/bookingController');

router.post('/', auth, createBooking);
router.get('/', auth, getBookings);
router.put('/:id', auth, updateBooking);
router.delete('/:id', auth, cancelBooking);

router.patch('/:id/approve', auth, role('admin'), approveBooking);
router.patch('/:id/reject', auth, role('admin'), rejectBooking);
router.delete('/:id/admin', auth, role('admin'), deleteBooking);

module.exports = role