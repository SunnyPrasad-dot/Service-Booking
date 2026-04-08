let User = require('../models/User');
let bcrypt = require('bcrypt');
let jwt = require('jsonwebtoken');
let { generateAccessToken, generateRefreshToken } = require('../utils/token');

exports.signup = async (req, res) => {
  let { username, email, password, role } = req.body;

  try {
    let hashed = await bcrypt.hash(password, 10);

    let user = await User.create({
      username,
      email,
      password: hashed,
      role
    });

    res.json({ message: "User created", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  let { email, password } = req.body;

  let user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  let isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  let accessToken = generateAccessToken(user);
  let refreshToken = generateRefreshToken(user);

res.cookie('accessToken', accessToken, {
  httpOnly: true,
  secure: false,
  sameSite: 'lax',
  maxAge: 15 * 60 * 1000
});

res.cookie('refreshToken', refreshToken, {
  httpOnly: true,
  secure: false,
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000
});


res.json({ accessToken, refreshToken });

};

exports.refresh = (req, res) => {
  let { token } = req.body;
  

  try {
    let decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    let accessToken = jwt.sign(
      { id: decoded.id },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken });
  } catch {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};