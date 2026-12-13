const path = require('path');
const parseId = require('./parseId');
const { readJsonArray, writeJsonArray } = require('./jsonFile');

const filePath = path.join(__dirname, '../data/user.json');

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 */

/**
 * @typedef {Object} ServiceResult
 * @property {number} status
 * @property {string} [error]
 * @property {unknown} [data]
 */

/**
 * @returns {User[]}
 */
function readUsers() {
  return readJsonArray(filePath);
}

/**
 * @param {User[]} users
 * @returns {void}
 */
function saveUsers(users) {
  writeJsonArray(filePath, users);
}

/**
 * @param {unknown} name
 * @returns {string}
 */
function readName(name) {
  return typeof name === 'string' ? name.trim() : '';
}

/**
 * Adds a user.
 * @param {unknown} name
 * @returns {ServiceResult}
 */
function addUser(name) {
  const cleanName = readName(name);
  if (!cleanName) {
    return { status: 400, error: 'name is required.' };
  }

  const users = readUsers();
  const highestId = users.reduce((highest, user) => (user.id > highest ? user.id : highest), 0);
  const user = {
    id: highestId + 1,
    name: cleanName,
  };

  users.push(user);
  saveUsers(users);

  return { status: 201, data: user };
}

/**
 * Deletes a user and that user's task assignments.
 * @param {unknown} rawId
 * @returns {ServiceResult}
 */
function deleteUser(rawId) {
  const id = parseId(rawId);
  if (!id) {
    return { status: 400, error: 'Invalid user id.' };
  }

  const users = readUsers();
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    return { status: 404, error: 'User not found.' };
  }

  const [deleted] = users.splice(index, 1);
  saveUsers(users);

  const { readTaskUsers, saveTaskUsers } = require('./taskUser');
  const assignments = readTaskUsers().filter((item) => item.userId !== deleted.id);
  saveTaskUsers(assignments);

  return { status: 200, data: deleted };
}

/**
 * Filters users by id.
 * @param {unknown} rawId
 * @returns {ServiceResult}
 */
function filterUsersById(rawId) {
  const id = parseId(rawId);
  if (!id) {
    return { status: 400, error: 'Invalid user id.' };
  }

  const users = readUsers().filter((user) => user.id === id);
  if (users.length === 0) {
    return { status: 404, error: 'User not found.' };
  }

  return { status: 200, data: users };
}

/**
 * @param {unknown} rawId
 * @param {unknown} name
 * @returns {ServiceResult}
 */
function updateUser(rawId, name) {
  const filtered = filterUsersById(rawId);
  if (filtered.error) return filtered;

  const cleanName = readName(name);
  if (!cleanName) {
    return { status: 400, error: 'name is required.' };
  }

  const users = readUsers();
  const index = users.findIndex((user) => user.id === filtered.data[0].id);
  const updatedUser = {
    ...users[index],
    name: cleanName,
  };

  users[index] = updatedUser;
  saveUsers(users);

  return { status: 200, data: updatedUser };
}

module.exports = {
  readUsers,
  saveUsers,
  addUser,
  deleteUser,
  filterUsersById,
  updateUser,
};
