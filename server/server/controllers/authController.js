import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";

// Register

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("Email already registered");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role || "buyer",
    phone,
  });

  const token = generateToken(user, res);

  res.status(201).json({
    success: true,
    message: "Registration Successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
    },
  });
});

// Login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: (email || "").toLowerCase() }).select(
    "+password",
  );

  if (!user) {
    res.status(401);
    throw new Error("Invalid Credentials");
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid Credentials");
  }

  if (user.isBlocked) {
    res.status(403);
    throw new Error("Your account has been blocked.");
  }

  if (user.role === "supplier" && !user.isApproved) {
    res.status(403);
    throw new Error("Supplier account is waiting for admin approval.");
  }

  const token = generateToken(user, res);

  res.json({
    success: true,
    message: "Login Successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
    },
  });
});

// Profile
export const getProfile = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// Update Profile
export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;

  if (name !== undefined && !name.trim()) {
    res.status(400);
    throw new Error("Name is required");
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = name !== undefined ? name.trim() : user.name;

  if (phone !== undefined) {
    user.phone = String(phone).trim();
  }

  await user.save();

  res.json({
    success: true,
    message: "Profile Updated Successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isApproved: user.isApproved,
      isBlocked: user.isBlocked,
      createdAt: user.createdAt,
    },
  });
});

// Logout
export const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "", {
    expires: new Date(0),
    httpOnly: true,
  });

  res.json({
    success: true,
    message: "Logout Successful",
  });
});
