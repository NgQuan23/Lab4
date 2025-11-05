import express from "express";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// Đăng ký
router.post("/register", async (req, res) => {
    try { 
        const { username, password, role } = req.body;

        // kiểm tra trùng username
        const existingUser = await User.findOne({ username });
        if (existingUser)
        return res.status(400).json({ message: "Username already exists" });

        const newUser = new User({ username, password, role });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
    });

// Đăng nhập
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: "Invalid username or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid username or password" });

        // Tạo token JWT
        const token = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        process.env.JWT_SECRET || "secretkey",
        { expiresIn: "1h" }
        );

        res.json({
        message: "Login successful",
        token,
        user: {
            id: user._id,
            username: user.username,
            role: user.role
        }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
    });

export default router;
