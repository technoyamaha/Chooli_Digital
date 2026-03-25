const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const pageRoutes = require('./routes/pageRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const tagRoutes = require('./routes/tagRoutes');
const commentRoutes = require('./routes/commentRoutes');
const userRoutes = require('./routes/userRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const settingRoutes = require('./routes/settingRoutes');
// sourav
const socialRoutes = require('./routes/socialRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const publicRoutes = require('./routes/publicRoutes');
const servicesPageRoutes = require("./routes/mainServicePageRoutes");
const aboutPageRoutes = require("./routes/aboutPageRoutes");
const contactRoutes = require("./routes/contactRoutes");
// sourav
const homepageRoutes = require("./routes/homepageRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const contactPageRoutes = require("./routes/contactPageRoutes");

// 09-03-2026
const servicePageRoutes = require("./routes/subServicePageRoutes");
const givingBackPageRoutes = require("./routes/givingBackPageRoutes");

const { verifyToken } = require('./middleware/authMiddleware');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors({
  origin: [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/dashboard', dashboardRoutes);

// sourav
app.use('/api/homepage', homepageRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/social-links', socialRoutes);
app.use("/api/services-page", servicesPageRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/about-page", aboutPageRoutes);
app.use("/api/services", servicePageRoutes);
app.use("/api/contact-page", contactPageRoutes);
app.use("/api/giving-back-page", givingBackPageRoutes);


// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Test protected route
app.get('/api/protected', verifyToken, (req, res) => {
  res.json({
    success: true,
    message: 'Access granted',
    user: req.user
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource was not found'
  });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
