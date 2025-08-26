var createError = require('http-errors');
var express = require('express');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
var helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routers
var reservationRouter = require('./routes/reservations');
var userRouter = require('./routes/users');
var authRouter = require('./routes/auth');

// Import custom middleware
var authenticateToken = require('./middlewares/auth');
var isAdmin = require('./middlewares/isAdmin');

var app = express();

// 1. Security HTTP headers
app.use(helmet());

// 2. CORS
app.use(cors());

// 3. Rate limiting
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests, please try again later.'
  })
);


// Enable if behind a proxy
app.set('trust proxy', false);

// 4. Logging
app.use(logger('dev'));

// 5. Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// 6. Database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Add global query timeout plugin
mongoose.plugin(schema => {
  schema.pre(
    ['find', 'findOne', 'findOneAndUpdate', 'update', 'aggregate'],
    function () {
      this.maxTimeMS(20000); // 5 seconds default
    }
  );
});

// 7. Public routes (no auth)
app.use('/auth', authRouter);

// 8. Protected routes (require valid JWT)
app.use('/users', authenticateToken, isAdmin, userRouter);
app.use('/reservations', authenticateToken, reservationRouter);

// 9. Catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// 10. Error handler
app.use(function (err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message,
      status: status,
      ...(req.app.get('env') === 'development' && { stack: err.stack })
    }
  });
});

module.exports = app;
