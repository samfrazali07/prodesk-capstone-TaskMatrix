import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Project from '../models/Project.js';

const hasProjectAccess = (project, userId) => {
  const uid = userId.toString();
  return (
    project.ownerId.toString() === uid ||
    project.members.some((memberId) => memberId.toString() === uid)
  );
};

/**
 * @desc    Create a new task inside a project owned/joined by user
 * @route   POST /api/tasks
 * @access  Private
 */
export const createTask = async (req, res, next) => {
  try {
    const { title, description, projectId, status, priority, dueDate } = req.body;

    if (!title || !String(title).trim()) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required',
      });
    }

    if (!projectId || !mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid projectId is required',
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (!hasProjectAccess(project, req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add tasks to this project',
      });
    }

    let parsedDueDate = null;
    if (dueDate) {
      const dateObj = new Date(dueDate);
      if (Number.isNaN(dateObj.getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid dueDate format',
        });
      }
      parsedDueDate = dateObj;
    }

    const task = await Task.create({
      title: String(title).trim(),
      description: description ? String(description).trim() : '',
      projectId,
      createdBy: req.user._id,
      assignedTo: req.user._id,
      status: status || 'To Do',
      priority: priority || 'Medium',
      dueDate: parsedDueDate,
    });

    const populatedTask = await Task.findById(task._id).populate('projectId', 'name status');

    return res.status(201).json({ success: true, task: populatedTask });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all tasks belonging to the authenticated user's projects
 * @route   GET /api/tasks
 * @access  Private
 */
export const getTasks = async (req, res, next) => {
  try {
    const userProjects = await Project.find({
      $or: [{ ownerId: req.user._id }, { members: req.user._id }],
    }).select('_id');

    const projectIds = userProjects.map((p) => p._id);

    const filter = {
      $or: [
        { projectId: { $in: projectIds } },
        { createdBy: req.user._id },
        { assignedTo: req.user._id },
      ],
    };

    if (req.query.projectId) {
      if (!mongoose.Types.ObjectId.isValid(req.query.projectId)) {
        return res.status(400).json({ success: false, message: 'Invalid projectId filter' });
      }
      const targetProject = await Project.findById(req.query.projectId);
      if (!targetProject) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      if (!hasProjectAccess(targetProject, req.user._id)) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to view tasks for this project',
        });
      }
      filter.projectId = req.query.projectId;
    }

    const tasks = await Task.find(filter)
      .populate('projectId', 'name status')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single task by ID
 * @route   GET /api/tasks/:id
 * @access  Private
 */
export const getTaskById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }

    const task = await Task.findById(req.params.id).populate('projectId', 'name ownerId members');
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const isCreator = task.createdBy.toString() === req.user._id.toString();
    const isAssignee = task.assignedTo?.toString() === req.user._id.toString();
    const isProjectMember = task.projectId && hasProjectAccess(task.projectId, req.user._id);

    if (!isCreator && !isAssignee && !isProjectMember) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this task',
      });
    }

    return res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a task
 * @route   PUT /api/tasks/:id
 * @access  Private
 */
export const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }

    const task = await Task.findById(req.params.id).populate('projectId', 'ownerId members');
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const isCreator = task.createdBy.toString() === req.user._id.toString();
    const isProjectMember = task.projectId && hasProjectAccess(task.projectId, req.user._id);

    if (!isCreator && !isProjectMember) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task',
      });
    }

    const { title, description, status, priority, dueDate, projectId } = req.body;
    if (title !== undefined) {
      if (!String(title).trim()) {
        return res.status(400).json({
          success: false,
          message: 'Task title cannot be empty',
        });
      }
      task.title = String(title).trim();
    }
    if (description !== undefined) task.description = String(description).trim();
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) {
      if (dueDate === null || dueDate === '') {
        task.dueDate = null;
      } else {
        const dateObj = new Date(dueDate);
        if (Number.isNaN(dateObj.getTime())) {
          return res.status(400).json({
            success: false,
            message: 'Invalid dueDate format',
          });
        }
        task.dueDate = dateObj;
      }
    }
    if (projectId !== undefined && String(projectId) !== String(task.projectId?._id || task.projectId)) {
      if (!mongoose.Types.ObjectId.isValid(projectId)) {
        return res.status(400).json({
          success: false,
          message: 'A valid projectId is required',
        });
      }
      const targetProject = await Project.findById(projectId);
      if (!targetProject) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      if (!hasProjectAccess(targetProject, req.user._id)) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to move task to this project',
        });
      }
      task.projectId = projectId;
    }

    await task.save();
    const updatedTask = await Task.findById(task._id).populate('projectId', 'name status');
    return res.status(200).json({ success: true, task: updatedTask });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task
 * @route   DELETE /api/tasks/:id
 * @access  Private
 */
export const deleteTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }

    const task = await Task.findById(req.params.id).populate('projectId', 'ownerId');
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const isCreator = task.createdBy.toString() === req.user._id.toString();
    const isProjectOwner =
      task.projectId && task.projectId.ownerId.toString() === req.user._id.toString();

    if (!isCreator && !isProjectOwner) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this task',
      });
    }

    await task.deleteOne();
    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
