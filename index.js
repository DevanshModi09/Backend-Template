const express = require('express');
const errorHandlerMiddleware = require('./middlewares/error-handler');

// Way 1: destructure the class you need
const { NotFoundError } = require('./errors');

// Way 2: keep the whole object and dot on it
const CustomError = require('./errors');

const app = express();

app.get('/', (req, res) => {
  throw new NotFoundError('Route not found');
});

app.get('/bad', (req, res) => {
  throw new CustomError.BadRequestError('Bad request example');
});

app.use((req, res) => {
  throw new CustomError.NotFoundError(`Route ${req.originalUrl} not found`);
});

app.use(errorHandlerMiddleware);

app.listen(3000);
