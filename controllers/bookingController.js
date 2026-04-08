let Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  let booking = await Booking.create({
    user: req.user.id,
    serviceName: req.body.serviceName,
    date: req.body.date
  });

  res.json(booking);
};

exports.getBookings = async (req, res) => {
  if (req.user.role === 'admin') {
    let bookings = await Booking.find().populate('user');
    return res.json(bookings);
  }

  let bookings = await Booking.find({ user: req.user.id });
  res.json(bookings);
};

exports.updateBooking = async (req, res) => {
  let booking = await Booking.findById(req.params.id);

  if (!booking || booking.status !== 'pending') {
    return res.status(400).json({ message: "Cannot update" });
  }

  if (booking.user.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not allowed" });
  }

  booking.serviceName = req.body.serviceName;
  await booking.save();

  res.json(booking);
};

exports.cancelBooking = async (req, res) => {
  let booking = await Booking.findById(req.params.id);

  if (booking.user.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not allowed" });
  }

  booking.status = 'cancelled';
  await booking.save();

  res.json(booking);
};

exports.approveBooking = async (req, res) => {
  let booking = await Booking.findById(req.params.id);
  booking.status = 'approved';
  await booking.save();
  res.json(booking);
};

exports.rejectBooking = async (req, res) => {
  let booking = await Booking.findById(req.params.id);
  booking.status = 'rejected';
  await booking.save();
  res.json(booking);
};

exports.deleteBooking = async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};