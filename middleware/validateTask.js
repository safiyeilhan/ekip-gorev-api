const { error } = require('../utils/response');
const { TASK_STATUS_VALUES } = require('../utils/taskStatus');

const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateTask(req, res, next) {
  const isUpdate = req.method === 'PUT';
  const body = req.body || {};
  const { title, description, assignee, status, priority } = body;

  if (!isUpdate || title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return error(res, 400, 'title is required.');
    }
  }

  if (!isUpdate || description !== undefined) {
    if (typeof description !== 'string' || !description.trim()) {
      return error(res, 400, 'description is required.');
    }
  }

  if (!isUpdate || assignee !== undefined) {
    if (typeof assignee !== 'string' || !assignee.trim()) {
      return error(res, 400, 'assignee is required.');
    }
  }

  if (status !== undefined && !TASK_STATUS_VALUES.includes(status)) {
    return error(res, 400, 'status must be bekleniyor, hazirlaniyor, or yapildi.');
  }

  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return error(res, 400, 'priority must be low, medium, or high.');
  }

  next();
}

module.exports = validateTask;
