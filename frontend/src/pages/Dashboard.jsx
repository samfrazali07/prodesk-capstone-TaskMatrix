import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CheckSquare,
  Clock,
  FolderKanban,
  Loader2,
  Plus,
  RefreshCw,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import projectService from '../services/projectService';
import taskService from '../services/taskService';

const Dashboard = () => {
  const { currentUser } = useAuth();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [projectName, setProjectName] = useState('');
  const [creatingProject, setCreatingProject] = useState(false);

  const [taskTitle, setTaskTitle] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [creatingTask, setCreatingTask] = useState(false);

  useEffect(() => {
    let active = true;

    const loadWorkspaceData = async () => {
      try {
        const [fetchedProjects, fetchedTasks] = await Promise.all([
          projectService.getProjects(),
          taskService.getTasks(),
        ]);
        if (active) {
          setProjects(fetchedProjects);
          setTasks(fetchedTasks);
          if (fetchedProjects.length > 0) {
            setSelectedProjectId(fetchedProjects[0]._id);
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to load workspace data.');
        }
      } finally {
        if (active) {
          setLoadingData(false);
        }
      }
    };

    loadWorkspaceData();
    return () => {
      active = false;
    };
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    setCreatingProject(true);
    setError('');
    setSuccessMessage('');
    try {
      const created = await projectService.createProject({ name: projectName.trim() });
      setProjects((prev) => [created, ...prev]);
      if (!selectedProjectId) setSelectedProjectId(created._id);
      setProjectName('');
      setSuccessMessage(`Project "${created.name}" created.`);
    } catch (err) {
      setError(err.message || 'Could not create project.');
    } finally {
      setCreatingProject(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskTitle.trim() || !selectedProjectId) return;
    setCreatingTask(true);
    setError('');
    setSuccessMessage('');
    try {
      const created = await taskService.createTask({
        title: taskTitle.trim(),
        projectId: selectedProjectId,
      });
      setTasks((prev) => [created, ...prev]);
      setTaskTitle('');
      setSuccessMessage(`Task "${created.title}" created.`);
    } catch (err) {
      setError(err.message || 'Could not create task.');
    } finally {
      setCreatingTask(false);
    }
  };

  const completedTasksCount = tasks.filter(
    (t) => t.status === 'Completed' || t.status === 'Done'
  ).length;
  const pendingTasksCount = tasks.filter(
    (t) => t.status === 'To Do' || t.status === 'Todo'
  ).length;
  const inProgressTasksCount = tasks.filter(
    (t) => t.status === 'In Progress' || t.status === 'Review'
  ).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome & Authenticated User Card */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5 mb-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              Authenticated Session Active
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {currentUser?.name}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Signed in as <span className="font-medium text-slate-700">{currentUser?.email}</span>{' '}
              ({currentUser?.role || 'Team Member'})
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
            <UserIcon className="h-5 w-5 text-indigo-600" />
            <div className="text-xs">
              <p className="font-semibold text-slate-800">{currentUser?.name}</p>
              <p className="text-slate-500">{currentUser?.email}</p>
            </div>
          </div>
        </section>

        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMessage && (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total Projects</p>
              <FolderKanban className="h-5 w-5 text-indigo-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{projects.length}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total Tasks</p>
              <CheckSquare className="h-5 w-5 text-slate-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{tasks.length}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Completed Tasks</p>
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{completedTasksCount}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Pending Tasks</p>
              <Clock className="h-5 w-5 text-amber-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{pendingTasksCount}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">In Progress Tasks</p>
              <RefreshCw className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-2">{inProgressTasksCount}</p>
          </div>
        </section>

        {/* Quick Actions & Lists */}
        {loadingData ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 flex items-center justify-center text-slate-500">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-600 mr-2" />
            Loading your projects and tasks...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Projects Panel */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Your Projects</h2>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Manage Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <form onSubmit={handleCreateProject} className="flex gap-2">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Quick add project name..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <button
                  type="submit"
                  disabled={creatingProject || !projectName.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </form>

              {projects.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No projects yet. Create your first project above.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {projects.slice(0, 5).map((project) => (
                    <li key={project._id} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{project.name}</p>
                        <p className="text-xs text-slate-500">
                          {project.description || `Status: ${project.status}`}
                        </p>
                      </div>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {project.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Tasks Panel */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Your Tasks</h2>
                <Link
                  to="/tasks"
                  className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Manage Tasks
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <form onSubmit={handleCreateTask} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Quick add task title..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-indigo-500 focus:outline-none"
                  disabled={projects.length === 0}
                >
                  {projects.length === 0 ? (
                    <option value="">Create a project first</option>
                  ) : (
                    projects.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name}
                      </option>
                    ))
                  )}
                </select>
                <button
                  type="submit"
                  disabled={creatingTask || !taskTitle.trim() || !selectedProjectId}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </form>

              {tasks.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No tasks yet. Select a project and add a task above.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {tasks.slice(0, 5).map((task) => (
                    <li key={task._id} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{task.title}</p>
                        <p className="text-xs text-slate-500">
                          {task.projectId?.name ? `${task.projectId.name} • ` : ''}
                          Priority: {task.priority}
                        </p>
                      </div>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        {task.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
