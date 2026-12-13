const path = require('path');
const { readJsonArray, writeJsonArray } = require('./jsonFile');

const filePath = path.join(__dirname, '../data/tasks.json');

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {string} assignee
 * @property {string} status
 * @property {string} priority
 * @property {string} createdAt
 */

/**
 * @returns {Task[]}
 */
function readTasks() {
  return readJsonArray(filePath);
}

/**
 * @param {Task[]} tasks
 * @returns {void}
 */
function saveTasks(tasks) {
  writeJsonArray(filePath, tasks);
}

module.exports = {
  readTasks,
  saveTasks,
};
