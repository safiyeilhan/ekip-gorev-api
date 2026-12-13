const fs = require('fs');
const path = require('path');

/**
 * @param {string} filePath
 * @returns {unknown[]}
 */
function readJsonArray(filePath) {
  if (!fs.existsSync(filePath)) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, '[]', 'utf-8');
    return [];
  }

  const content = fs.readFileSync(filePath, 'utf-8').trim();
  if (!content) return [];

  const data = JSON.parse(content);
  if (!Array.isArray(data)) {
    throw new Error(`Expected an array in ${path.basename(filePath)}`);
  }

  return data;
}

/**
 * @param {string} filePath
 * @param {unknown[]} data
 * @returns {void}
 */
function writeJsonArray(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = {
  readJsonArray,
  writeJsonArray,
};
