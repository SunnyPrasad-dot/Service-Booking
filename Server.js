require('dotenv').config();

let express = require('express');
let connectDB = require('./config/db');

let app = express();
let cors = require('cors');
const cookieParser = require('cookie-parser');



connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:4000",
  credentials: true,
}));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});