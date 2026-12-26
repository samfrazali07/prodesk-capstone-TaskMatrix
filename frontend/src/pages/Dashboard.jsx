import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  FolderKanban,
  Kanban,
  LogOut,
  Plus,
  ShieldCheck,
  User as UserIcon,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import projectService from '../services/projectService';
import taskService from '../services/taskService';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');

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
    try {
      const created = await projectService.createProject({ name: projectName.trim() });
      setProjects((prev) => [created, ...prev]);
      if (!selectedProjectId) setSelectedProjectId(created._id);
      setProjectName('');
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
    try {
      const created = await taskService.createTask({
        title: taskTitle.trim(),
        projectId: selectedProjectId,
      });
      setTasks((prev) => [created, ...prev]);
      setTaskTitle('');
    } catch (err) {
      setError(err.message || 'Could not create task.');
    } finally {
      setCreatingTask(false);
    }
  };

  const handleLogout = () => {
    setProjects([]);
    setTasks([]);
    logout();
    navigate('/login', { replace: true });
  };

  const completedTasksCount = tasks.filter((t) => t.status === 'Done').length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Kanban className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">TaskMatrix</span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 border border-indigo-200/70">
              Sprint 14
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2.5 text-right">
              <div>
                <p className="text-sm font-semibold text-slate-900 leading-tight">
                  {currentUser?.name}
                </p>
                <p className="text-xs text-slate-500">{currentUser?.email}</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm">
                {currentUser?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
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

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <CheckSquare className="h-5 w-5 text-amber-600" />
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
              <h2 className="text-lg font-semibold text-slate-900">Your Projects</h2>

              <form onSubmit={handleCreateProject} className="flex gap-2">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="New project name..."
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
                  {projects.map((project) => (
                    <li key={project._id} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{project.name}</p>
                        <p className="text-xs text-slate-500">Status: {project.status}</p>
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
              <h2 className="text-lg font-semibold text-slate-900">Your Tasks</h2>

              <form onSubmit={handleCreateTask} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="New task title..."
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
                  {tasks.map((task) => (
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
