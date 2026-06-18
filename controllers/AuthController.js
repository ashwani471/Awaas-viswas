const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/UserModel");
const UserModel = require("../models/UserModel");

const salt = bcrypt.genSaltSync(10);

const signupUser = async (req, res) => {
  const { name, phone, email, username, password } = req.body;
  const phoneFormat = /^\[6-9]\d{9}$/;
  const mailFormat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  const usernameFormat = /^[a-zA-Z0-9_]+$/;
  const passwordFormat =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (name.length < 2 || name.length > 50) {
    res.status(400).json({ error: "Name must be between 2 and 50 characters" });
    return;
  }

  if (!phoneFormat.test(phone)) {
    res.status(400).json({
      error:
        "Phone number must be 10 digits and start with a digit greater than or equal to 6",
    });
    return;
  }

  if (!mailFormat.test(email)) {
    res.status(400).json({ error: "Invalid email format" });
    return;
  }

  if (!usernameFormat.test(username)) {
    res.status(400).json({
      error: "Username can only contain letters, numbers, and underscores",
    });
    return;
  }

  if (!passwordFormat.test(password)) {
    res.status(400).json({
      error:
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    });
    return;
  }

  try {
    const userByUsername = await userModel.findOne({ username: username });
    if (userByUsername) {
      res.status(400).json({ error: "Username already exists" });
      return;
    }

    const userByEmail = await userModel.find({ email: email });
    if (userByEmail) {
      res.status(400).json({ error: "Email already exists" });
      return;
    }

    const userByPhone = await userModel.find({ phone: phone });
    if (userByPhone) {
      res.status(400).json({ error: "Phone number already exists" });
      return;
    }

    const user = await UserModel.create({
      name,
      phone,
      email,
      username,
      password: bcrypt.hashSync(password, salt),
    });
    res.status(201).json(user);
  } catch (error) {}
  res.end("Signup done");
};

const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const userDoc = await UserModel.findOne({ username: username });
    if (!userDoc) {
      res.status(400).json("Invalid username");
      return;
    }
    const isValidPassword = bcrypt.compareSync(password, userDoc.password);
    if (!isValidPassword) {
      res.staus(400).json("Invalid username and password");
      return;
    }
    const token = jwt.sign({ id: userDoc.id }, process.env.JWT_SECRET);
    res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "none",
        secure: true,
      })
      .status(200)
      .json({ message: "Login successful" });
  } catch (e) {}

  res.end();
};

module.exports = { signupUser, loginUser };
