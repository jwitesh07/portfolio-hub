const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.json({ ok:false, msg:"User already exists" });

  const hash = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hash });

  res.json({ ok:true, msg:"Registration successful" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ ok:false });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ ok:false });

  const token = jwt.sign({ id:user._id }, process.env.JWT_SECRET);

  res.json({ ok:true, token });
});

router.get("/me", async (req, res) => {
  const token = req.headers.authorization;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const user = await User.findById(decoded.id).select("-password");
  res.json(user);
});

module.exports = router;
