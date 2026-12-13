/**
 * @param {unknown} value
 * @returns {number | null}
 */
function parseId(value) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

module.exports = parseId;
