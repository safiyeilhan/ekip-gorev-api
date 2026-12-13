/**
 * @template T
 * @typedef {Object} ApiResponse
 * @property {boolean} result
 * @property {number} count
 * @property {T} data
 * @property {string} [error]
 */

/**
 * Standart basarili yanit olusturur.
 * @template T
 * @param {T} data
 * @param {number} [count]
 * @returns {ApiResponse<T>}
 */
function response(data, count) {
  const calculatedCount =
    typeof count === 'number'
      ? count
      : Array.isArray(data)
        ? data.length
        : data
          ? 1
          : 0;

  return {
    result: Array.isArray(data) ? data.length > 0 : Boolean(data),
    count: calculatedCount,
    data,
  };
}

/**
 * Standart hata yaniti gonderir.
 * @param {import('express').Response} res
 * @param {number} statusCode
 * @param {string} message
 */
function error(res, statusCode, message) {
  /** @type {ApiResponse<null>} */
  const payload = {
    result: false,
    count: 0,
    data: null,
    error: message,
  };

  return res.status(statusCode).json(payload);
}

module.exports = {
  response,
  error,
};