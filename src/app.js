const express = require('express');
const swaggerUi = require('swagger-ui-express');
const taskRouter = require('../routes/taskRouter');
const userRouter = require('../routes/userRouter');
const taskUserRouter = require('../routes/taskUserRouter');
const openapi = require('../docs/openapi.json');
const { error } = require('../utils/response');

const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.use('/api/tasks', taskRouter);
app.use('/api/users', userRouter);
app.use('/api/task-users', taskUserRouter);

app.use((req, res) => {
  error(res, 404, 'Not found.');
});

module.exports = app;