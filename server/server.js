const path = require('path');

// Resolve the environment file next to the backend entry point. cPanel may
// start this application with a working directory different from `server/`.
require('dotenv').config({ path: path.join(__dirname, '.env') });
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

// Connect to database and start server
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Start server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

startServer();
