const express = require('express');
const { body } = require('express-validator');
const {
  getTasks,
  getTaskStats,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/stats', getTaskStats);
router.get('/', getTasks);

router.post(
  '/',
  [body('title').trim().notEmpty().withMessage('Task title is required')],
  createTask
);

router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
