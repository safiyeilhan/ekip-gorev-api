const express = require('express');
const { response, error } = require('../utils/response');
const { readUsers, addUser, deleteUser, filterUsersById, updateUser } = require('../utils/user');
const { listTasksByUser } = require('../utils/taskUser');

const router = express.Router();

/**
 * @param {import('express').Response} res
 * @param {{ status: number, error?: string, data?: unknown }} result
 * @param {number} [count]
 */
function sendResult(res, result, count) {
  if (result.error) return error(res, result.status, result.error);
  return res.status(result.status).json(response(result.data, count));
}

router.get('/', (req, res) => {
  if (req.query.id !== undefined) {
    return sendResult(res, filterUsersById(req.query.id));
  }

  return res.status(200).json(response(readUsers()));
});

router.get('/:id/tasks', (req, res) => {
  return sendResult(res, listTasksByUser(req.params.id));
});

router.get('/:id', (req, res) => {
  const result = filterUsersById(req.params.id);
  if (result.error) return error(res, result.status, result.error);
  return res.status(200).json(response(result.data[0], 1));
});

router.post('/', (req, res) => {
  return sendResult(res, addUser(req.body && req.body.name), 1);
});

router.put('/:id', (req, res) => {
  return sendResult(res, updateUser(req.params.id, req.body && req.body.name), 1);
});

router.delete('/:id', (req, res) => {
  return sendResult(res, deleteUser(req.params.id), 1);
});

module.exports = router;
