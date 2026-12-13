const TASK_STATUSES = [
  { value: 'bekleniyor', label: 'Bekleniyor' },
  { value: 'hazirlaniyor', label: 'Hazırlanıyor' },
  { value: 'yapildi', label: 'Yapıldı' },
];

const TASK_STATUS_VALUES = TASK_STATUSES.map((status) => status.value);

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isTaskStatus(value) {
  return TASK_STATUS_VALUES.includes(value);
}

module.exports = {
  TASK_STATUSES,
  TASK_STATUS_VALUES,
  isTaskStatus,
};
