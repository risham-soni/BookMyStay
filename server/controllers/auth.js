const User = require("../models/user.js");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET || "BookMyStaySecretKey2026";

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, username: user.username, email: user.email },
        JWT_SECRET,
        { expiresIn: "7d" }
    );
};

module.exports.signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: "Username, email, and password are required." });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({ success: false, message: "A user with the given email already exists." });
        }

        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        const token = generateToken(registeredUser);

        res.status(201).json({
            success: true,
            message: "Welcome to BookMyStay! Registered successfully.",
            token,
            user: {
                _id: registeredUser._id,
                username: registeredUser.username,
                email: registeredUser.email
            }
        });
    } catch (e) {
        res.status(400).json({ success: false, message: e.message || "Registration failed." });
    }
};

module.exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: "Username and password are required." });
        }

        const { user, error } = await User.authenticate()(username, password);
        if (error || !user) {
            return res.status(401).json({ success: false, message: "Invalid username or password." });
        }

        const token = generateToken(user);

        res.status(200).json({
            success: true,
            message: `Welcome back, ${user.username}!`,
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (e) {
        res.status(500).json({ success: false, message: e.message || "Login failed." });
    }
};

module.exports.getCurrentUser = async (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            _id: req.user._id,
            username: req.user.username,
            email: req.user.email
        }
    });
};
