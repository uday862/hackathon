const User = require('../models/User');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// Generate 6 digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.signup = async (req, res) => {
    try {
        const { name, email, password, role, adminSecretCode } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        let assignedRole = 'user';

        if (role === 'admin') {
            if (adminSecretCode !== process.env.ADMIN_SECRET_CODE) {
                return res.status(400).json({ message: 'Invalid Admin Secret Code' });
            }
            assignedRole = 'admin';
        }

        const user = await User.create({
            name,
            email,
            password,
            role: assignedRole
        });

        const welcomeMessage = `Welcome to Nova Trust, ${name}!\n\nYour account has been successfully created with the role: ${assignedRole.toUpperCase()}.\n\nThank you for joining our next-generation secure platform.`;
        
        try {
            await sendEmail({
                email: user.email,
                subject: 'Welcome to Nova Trust',
                message: welcomeMessage
            });
            console.log(`Welcome email triggered for ${user.email}`);
        } catch (emailErr) {
            console.error('Failed to send welcome email:', emailErr);
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            if (user.role === 'admin') {
                // Admin Flow: Generate OTP and send email
                const otp = generateOTP();
                user.otp = otp;
                user.otpExpire = Date.now() + 5 * 60 * 1000; // 5 mins
                await user.save();

                console.log(`\n=== ADMIN LOGIN OTP: ${otp} ===\n`);

                const message = `Your admin login OTP is ${otp}. It expires in 5 minutes.`;
                
                try {
                    await sendEmail({
                        email: user.email,
                        subject: 'Admin Login OTP',
                        message
                    });
                    
                    return res.status(200).json({
                        message: 'OTP sent to email',
                        requireOtp: true,
                        email: user.email
                    });
                } catch (err) {
                    console.error(err);
                    user.otp = undefined;
                    user.otpExpire = undefined;
                    await user.save();
                    return res.status(500).json({ message: 'Email could not be sent' });
                }
            } else {
                // Normal User Flow
                return res.status(200).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: generateToken(user._id)
                });
            }
        } else {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });

        if (!user || user.role !== 'admin') {
            return res.status(400).json({ message: 'Invalid request' });
        }

        if (user.otp !== otp || user.otpExpire < Date.now()) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // OTP is valid
        user.otp = undefined;
        user.otpExpire = undefined;
        await user.save();

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.resendOTP = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.role !== 'admin') {
            return res.status(400).json({ message: 'Invalid request' });
        }

        const otp = generateOTP();
        user.otp = otp;
        user.otpExpire = Date.now() + 5 * 60 * 1000;
        await user.save();

        const message = `Your new admin login OTP is ${otp}. It expires in 5 minutes.`;
        
        await sendEmail({
            email: user.email,
            subject: 'New Admin Login OTP',
            message
        });

        res.status(200).json({ message: 'OTP resent to email' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const otp = generateOTP();
        user.otp = otp;
        user.otpExpire = Date.now() + 5 * 60 * 1000;
        await user.save();

        console.log(`\n=== FORGOT PASSWORD OTP: ${otp} ===\n`);

        const message = `Your password reset OTP is ${otp}. It expires in 5 minutes.`;
        
        await sendEmail({
            email: user.email,
            subject: 'Password Reset OTP',
            message
        });

        res.status(200).json({ message: 'OTP sent to email' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.otp !== otp || user.otpExpire < Date.now()) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // OTP is valid, reset password
        user.password = newPassword;
        user.otp = undefined;
        user.otpExpire = undefined;
        await user.save();

        res.status(200).json({ message: 'Password reset successful' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.googleMockLogin = async (req, res) => {
    try {
        // Mock Google User Payload
        const mockEmail = 'hackathon.judge@gmail.com';
        const mockName = 'Hackathon Judge';
        const mockPassword = 'mock_google_password_123'; // Users won't use this, but it's required by the schema

        let user = await User.findOne({ email: mockEmail });

        if (!user) {
            // Create the mock user if they don't exist
            user = await User.create({
                name: mockName,
                email: mockEmail,
                password: mockPassword,
                role: 'user'
            });
        }

        // Auto-login the user
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
