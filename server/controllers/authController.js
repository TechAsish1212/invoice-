import User from "../Models/user.model.js";
import jwt from 'jsonwebtoken';

// generate token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    })
}


// register 
export const userRegister = async (req, res) => {

    const { name, email, password } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const existedUser = await User.findOne({ email });
        if (existedUser) {
            return res.status(400).json({ success: false, message: "user already exists" });
        }

        const user = await User.create({ name, email, password });

        if (user) {
            return res.status(201).json({
                success: true, message: "User register successfully",
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            })
        }
        else {
            return res.status(400).json({ success: false, message: "Invalid user data" });
        }

    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}

// login
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    try {
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(400).json({ success: false, message: "User does not exist" });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Incorrect password" });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                businessName: user.businessName || "",
                address: user.address || "",
                phone: user.phone || "",
            },
            token: generateToken(user._id),
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

// GET USER PROFILE
export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        return res.status(200).json({
            success: true,
            _id: user._id,
            name: user.name,
            email: user.email,
            businessName: user.businessName || "",
            address: user.address || "",
            phone: user.phone || "",
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal Server error' });
    }
}


// update user profile
export const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.businessName = req.body.businessName || user.businessName;
            user.address = req.body.address || user.address;
            user.phone = req.body.phone || user.phone;

            const updatedUser = await user.save();

            return res.status(200).json({
                success: true, message: 'Profile is Update',
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                businessName: updatedUser.businessName,
                address: updatedUser.address,
                phone: updatedUser.phone,
            });

        }
        else {
            return res.status(400).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
}

