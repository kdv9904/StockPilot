import asyncHandler from 'express-async-handler';
import User from './../models/userModel.js';
import jwt from 'jsonwebtoken';

const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Check if token is in cookies
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  // Or check if token is in Authorization header
  else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  console.log("Received Token:", token); // Debug

  if (!token) {
    res.status(401);
    throw new Error("Not authorized, token missing");
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(verified.id).select("-password");

    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token invalid");
  }
});

export default protect;
