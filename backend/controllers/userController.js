import asyncHandler from 'express-async-handler';
import User from './../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import Token from './../models/tokenModel.js';
import sendMail from './../utils/sendMail.js';

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

// REGISTER USER
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, address, role } = req.body;

  if (!name || !email || !password || !address || !role) {
    res.status(400);
    throw new Error("Please fill in all required fields");
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error("Password must be at least 6 characters");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("Email has already been registered");
  }

  // ✅ Check if the request is from an authenticated admin
  const isAdmin = req.user && req.user.role === "admin";

  const user = await User.create({
    name,
    email,
    password,
    address,
    isVerified: isAdmin ? true : false,
    role: role || "customer"
  });

  // If admin created the user → skip email verification
  if (isAdmin) {
    const token = generateToken(user._id);
    return res.status(201).json({
      message: "User created by admin successfully.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
        isVerified: true,
      },
      token,
    });
  }

  // ➕ Continue with normal user verification flow

  const verificationToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(verificationToken).digest("hex");

  // Remove existing token if any
  await Token.deleteMany({ userId: user._id });

  await Token.create({
    userId: user._id,
    token: hashedToken,
    createdAt: Date.now(),
    expiresAt: Date.now() + 30 * 60 * 1000, // 30 minutes
  });

  const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;
  const message = `
    <h2>Hello ${user.name},</h2>
    <p>Please verify your email by clicking the link below:</p>
    <a href="${verifyUrl}" target="_blank">${verifyUrl}</a>
    <p>This link is valid for 30 minutes.</p>
  `;

  await sendMail(user.email, "Email Verification", message, process.env.EMAIL_HOST_USER);

  const token = generateToken(user._id);

  res.status(201).json({
    message: "User registered. Verification email sent.",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
      isVerified: false,
    },
    token,
  });
});


export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.params;

  if (!token) {
    res.status(400);
    throw new Error("No token provided");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  console.log("🔍 Incoming raw token:", token);
  console.log("🔐 Searching for hashedToken:", hashedToken);

  const tokenDoc = await Token.findOne({
    token: hashedToken,
    expiresAt: { $gt: Date.now() },
  });

  if (!tokenDoc) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  const user = await User.findById(tokenDoc.userId);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.isVerified) {
    return res.status(400).json({ message: "User already verified" });
  }

  user.isVerified = true;
  await user.save();
  await tokenDoc.deleteOne();

  return res.status(200).json({ message: "Email verified successfully" });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    res.status(400);
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(400);
    throw new Error("Invalid email or password");
  }

  if (!user.isVerified && user.role !== 'admin' && user.role !== 'customer') {
    res.status(400);
    throw new Error("Please verify your email first");
  }

  const token = generateToken(user._id);

  // ✅ Add this block to set token in cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" ? true : false,
    sameSite: "Lax", // "None" if using cross-origin
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
    },
    token, // optional if you're using cookies
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,          // for HTTPS: use true
    sameSite: "lax",        // for cross-site: use "none" with secure:true
    path: "/"
  });

  return res.status(200).json({ message: "Successfully logged out" });
});

// GET USER
export const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    const { _id, name, email, address, role } = user;
    res.status(200).json({ _id, name, email, address, role });
  } else {
    res.status(400);
    throw new Error("User not found");
  }
});

// LOGIN STATUS
export const loginStatus = asyncHandler(async (req, res) => {
  const token = req.cookies.token;
  if (!token) return res.json(false);

  const verified = jwt.verify(token, process.env.JWT_SECRET);
  return res.json(!!verified);
});

// UPDATE USER PROFILE
export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.address = req.body.address || user.address;

    // ✅ Update password if provided
    if (req.body.password && req.body.password.trim() !== "") {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      address: updatedUser.address,
      role: updatedUser.role, // you can include this for frontend display
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});


// CHANGE PASSWORD
export const changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const { oldPassword, password } = req.body;

  if (!user) {
    res.status(400);
    throw new Error("User not found");
  }

  if (!oldPassword || !password) {
    res.status(400);
    throw new Error("Please provide old and new password");
  }

  const passwordIsCorrect = await bcrypt.compare(oldPassword, user.password);

  if (passwordIsCorrect) {
    user.password = password;
    await user.save(); // ✅ triggers hashing
    res.status(200).send("Password changed successfully");
  } else {
    res.status(400);
    throw new Error("Old password is incorrect");
  }
});

// FORGOT PASSWORD
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    res.status(400);
    throw new Error("User not found,please signup first");
  }

  let token = await Token.findOne({ userId: user._id });
  if (token) await token.deleteOne();

  const resetToken = crypto.randomBytes(32).toString("hex") + user._id;
  const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

  await new Token({
    userId: user._id,
    token: hashedToken,
    createdAt: Date.now(),
    expiresAt: Date.now() + 30 * 60 * 1000, // 30 mins
  }).save();

  const resetUrl = `${process.env.FRONTEND_URL}/resetpassword/${resetToken}`;

  const message = `
    <h1>Hello ${user.name}</h1>
    <p>Please use the link below to reset your password:</p>
    <p>This link is valid for only 30 minutes.</p>
    <a href="${resetUrl}" clicktracking=off>${resetUrl}</a>
    <p>Regards,<br/>Pinvent Team</p>
  `;

  try {
    await sendMail(user.email, 'Password Reset Request', message, process.env.EMAIL_HOST_USER);
    res.status(200).json({ success: true, message: "Reset Email Sent" });
  } catch (error) {
    res.status(500);
    throw new Error("Email not sent, please try again");
  }
});

// RESET PASSWORD
export const resetPassword = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const { resetToken } = req.params;

  const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

  const userToken = await Token.findOne({
    token: hashedToken,
    expiresAt: { $gt: Date.now() }
  });

  if (!userToken) {
    res.status(500);
    throw new Error("Invalid or expired token");
  }

  const user = await User.findById(userToken.userId);
  if (!user) {
    res.status(400);
    throw new Error("User not found, please signup");
  }

  user.password = password;
  await user.save(); // ✅ triggers hashing
  res.status(200).json({ message: "Password reset successfully" });
});

export const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const deletedUser = await User.findByIdAndDelete(userId);
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL USERS
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password"); // Don't send password
  res.status(200).json(users);
});

