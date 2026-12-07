const user = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { name, email, password } = req.body;
  const existantUser = await user.findOne({ email: email });
  if (existantUser) {
    return res
      .status(403)
      .json({ message: "user already exists with this email" });
  }
  const encrytedPassword = bcrypt.hashSync(password, 20);

  const newUser = new user({
    name: name,
    email: email,
    password: encrytedPassword,
  });

  await newUser.save();

  const token = jwt.sign(
    {
      id: newUser._id,
    },
    process.env.SECRET_KEY,
  );

  return res.status(200).json({ token: token });
  //   return res.status(201).json({ message: "user created successfully" });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const existantUser = await user.findOne({ email: email });
  if (!existantUser) {
    return res.status(404).json({ message: "email not found" });
  }
  const ComparePassword = bcrypt.compareSync(password, existantUser.password);
  if (!ComparePassword) {
    return res.status(400).json({ message: "Incorrect Password" });
  }
  const token = jwt.sign(
    {
      id: existantUser._id,
    },
    process.env.SECRET_KEY,
  );

  return res.status(200).json({ token: token });
};

module.exports = {
  register,
  login,
};
