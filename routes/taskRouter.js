const express = require('express');
const validateTask = require('../middleware/validateTask');
const parseId = require('../utils/parseId');
const { readTasks, saveTasks } = require('../utils/taskStore');
const { readTaskUsers, saveTaskUsers } = require('../utils/taskUser');
const { TASK_STATUSES, isTaskStatus } = require('../utils/taskStatus');
const { response, error } = require('../utils/response');

const router = express.Router();

/**
 * @param {unknown} nextValue
 * @param {string} currentValue
 * @returns {string}
 */
function pickText(nextValue, currentValue) {
  return typeof nextValue === 'string' ? nextValue.trim() : currentValue;
}

/**
 * @param {string} rawId
 * @param {import('express').Response} res
 */
function findTask(rawId, res) {
  const id = parseId(rawId);
  if (!id) {
    error(res, 400, 'Invalid task id.');
    return null;
  }

  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    error(res, 404, 'Task not found.');
    return null;
  }

  return { tasks, index, task: tasks[index] };
}

function listTasks(req, res) {
  const status = req.query.status;
  let tasks = readTasks();

  if (status !== undefined) {
    if (!isTaskStatus(status)) {
      return error(res, 400, 'status must be bekleniyor, hazirlaniyor, or yapildi.');
    }
    tasks = tasks.filter((task) => task.status === status);
  }

  return res.status(200).json(response(tasks));
}

function taskBoard(req, res) {
  const tasks = readTasks();
  const columns = TASK_STATUSES.map((status) => {
    const columnTasks = tasks.filter((task) => task.status === status.value);
    return {
      value: status.value,
      label: status.label,
      count: columnTasks.length,
      tasks: columnTasks,
    };
  });

  return res.status(200).json(response(columns, tasks.length));
}

router.get('/statuses', (req, res) => {
  return res.status(200).json(response(TASK_STATUSES));
});

router.get('/board', taskBoard);

router.get('/', listTasks);

router.get('/:id', (req, res) => {
  const found = findTask(req.params.id, res);
  if (!found) return;

  return res.status(200).json(response(found.task, 1));
});

router.post('/', validateTask, (req, res) => {
  const tasks = readTasks();
  const highestId = tasks.reduce((highest, task) => (task.id > highest ? task.id : highest), 0);

  const newTask = {
    id: highestId + 1,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    assignee: req.body.assignee.trim(),
    status: req.body.status || 'bekleniyor',
    priority: req.body.priority || 'medium',
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  saveTasks(tasks);

  return res.status(201).json(response(newTask, 1));
});

router.put('/:id', validateTask, (req, res) => {
  const found = findTask(req.params.id, res);
  if (!found) return;

  const { tasks, index, task: current } = found;
  const updatedTask = {
    ...current,
    title: pickText(req.body.title, current.title),
    description: pickText(req.body.description, current.description),
    assignee: pickText(req.body.assignee, current.assignee),
    status: req.body.status !== undefined ? req.body.status : current.status,
    priority: req.body.priority !== undefined ? req.body.priority : current.priority,
  };

  tasks[index] = updatedTask;
  saveTasks(tasks);

  return res.status(200).json(response(updatedTask, 1));
});

router.delete('/:id', (req, res) => {
  const found = findTask(req.params.id, res);
  if (!found) return;

  const { tasks, index } = found;
  const [deleted] = tasks.splice(index, 1);
  saveTasks(tasks);

  const assignments = readTaskUsers().filter((item) => item.taskId !== deleted.id);
  saveTaskUsers(assignments);

  return res.status(200).json(response(deleted, 1));
});

module.exports = router;
