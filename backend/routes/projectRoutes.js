import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

const router = express.Router();

router.use(authMiddleware);

router.route('/').post(createProject).get(getProjects);
router.route('/:id').get(getProjectById).put(updateProject).delete(deleteProject);

export default router;
