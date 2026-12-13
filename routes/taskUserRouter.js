const express = require('express');
const parseId = require('../utils/parseId');
const { response, error } = require('../utils/response');
const { readTaskUsers, assignTaskToUser, unassignTask } = require('../utils/taskUser');

const router = express.Router();

/**
 * @param {import('express').Response} res
 * @param {{ status: number, error?: string, data?: unknown }} result
 */
function sendResult(res, result) {
  if (result.error) return error(res, result.status, result.error);
  return res.status(result.status).json(response(result.data, 1));
}

router.get('/', (req, res) => {
  let assignments = readTaskUsers();

  if (req.query.taskId !== undefined) {
    const taskId = parseId(req.query.taskId);
    if (!taskId) return error(res, 400, 'Invalid task id.');
    assignments = assignments.filter((item) => item.taskId === taskId);
  }

  if (req.query.userId !== undefined) {
    const userId = parseId(req.query.userId);
    if (!userId) return error(res, 400, 'Invalid user id.');
    assignments = assignments.filter((item) => item.userId === userId);
  }

  return res.status(200).json(response(assignments));
});

router.post('/', (req, res) => {
  const body = req.body || {};
  return sendResult(res, assignTaskToUser(body.taskId, body.userId));
});

router.delete('/:taskId/:userId', (req, res) => {
  return sendResult(res, unassignTask(req.params.taskId, req.params.userId));
});

module.exports = router;
