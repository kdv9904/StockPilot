import asyncHandler from 'express-async-handler';
import User from './../models/userModel.js';
import jwt from 'jsonwebtoken';

const protectOptional = asyncHandler(async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    req.user = null; // No user attached for public routes
    return next();
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(verified.id).select("-password");

    if (!user) {
      req.user = null;
      return next(); // Still allow access as public user
    }

    req.user = user;
    next();
  } catch (error) {
    req.user = null;
    next(); // Continue without throwing
  }
});

export default protectOptional;
