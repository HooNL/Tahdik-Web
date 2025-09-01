const express = require('express');
const dotenv = require('dotenv')
const logger = require('./middleware/logger');
const morgan = require('morgan');

// Route files
const menus = require('./routes/menus');

// Load env vars
dotenv.config({path: './config/config.env'})

const app = express();

app.use(express.json());
app.use(logger);
// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Menus routes
app.use('/api/data/menus', menus);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
