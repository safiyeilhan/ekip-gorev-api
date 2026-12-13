const path = require('path');
const parseId = require('./parseId');
const { readJsonArray, writeJsonArray } = require('./jsonFile');
const { readTasks } = require('./taskStore');
const { readUsers } = require('./user');

const filePath = path.join(__dirname, '../data/taskUser.json');

/**
 * @typedef {Object} TaskUser
 * @property {number} taskId
 * @property {number} userId
 */

/**
 * @typedef {Object} ServiceResult
 * @property {number} status
 * @property {string} [error]
 * @property {unknown} [data]
 */

/**
 * @returns {TaskUser[]}
 */
function readTaskUsers() {
  return readJsonArray(filePath);
}

/**
 * @param {TaskUser[]} assignments
 * @returns {void}
 */
function saveTaskUsers(assignments) {
  writeJsonArray(filePath, assignments);
}

/**
 * Assigns a task to a user.
 * @param {unknown} rawTaskId
 * @param {unknown} rawUserId
 * @returns {ServiceResult}
 */
function assignTaskToUser(rawTaskId, rawUserId) {
  const taskId = parseId(rawTaskId);
  const userId = parseId(rawUserId);
  if (!taskId || !userId) {
    return { status: 400, error: 'taskId and userId must be positive integers.' };
  }

  const task = readTasks().find((item) => item.id === taskId);
  if (!task) {
    return { status: 404, error: 'Task not found.' };
  }

  const user = readUsers().find((item) => item.id === userId);
  if (!user) {
    return { status: 404, error: 'User not found.' };
  }

  const assignments = readTaskUsers();
  const existing = assignments.find((item) => item.taskId === taskId && item.userId === userId);
  if (existing) {
    return { status: 200, data: existing };
  }

  const assignment = { taskId, userId };
  assignments.push(assignment);
  saveTaskUsers(assignments);

  return { status: 201, data: assignment };
}

/**
 * Lists tasks assigned to a user.
 * @param {unknown} rawUserId
 * @returns {ServiceResult}
 */
function listTasksByUser(rawUserId) {
  const userId = parseId(rawUserId);
  if (!userId) {
    return { status: 400, error: 'Invalid user id.' };
  }

  const user = readUsers().find((item) => item.id === userId);
  if (!user) {
    return { status: 404, error: 'User not found.' };
  }

  const taskIds = readTaskUsers()
    .filter((item) => item.userId === userId)
    .map((item) => item.taskId);
  const tasks = readTasks().filter((task) => taskIds.includes(task.id));

  return { status: 200, data: tasks };
}

/**
 * Takes an assigned task back from a user.
 * @param {unknown} rawTaskId
 * @param {unknown} rawUserId
 * @returns {ServiceResult}
 */
function unassignTask(rawTaskId, rawUserId) {
  const taskId = parseId(rawTaskId);
  const userId = parseId(rawUserId);
  if (!taskId || !userId) {
    return { status: 400, error: 'taskId and userId must be positive integers.' };
  }

  const assignments = readTaskUsers();
  const index = assignments.findIndex((item) => item.taskId === taskId && item.userId === userId);
  if (index === -1) {
    return { status: 404, error: 'Assignment not found.' };
  }

  const [removed] = assignments.splice(index, 1);
  saveTaskUsers(assignments);

  return { status: 200, data: removed };
}

module.exports = {
  readTaskUsers,
  saveTaskUsers,
  assignTaskToUser,
  listTasksByUser,
  unassignTask,
};
