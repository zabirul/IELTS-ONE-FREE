import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  CheckCircle2,
  Trash2,
  Filter,
  Sparkles,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { StudyTask, SkillType, UserProfile } from '../types';
import { StorageService } from '../services/storage';
import { useAuth } from '../contexts/AuthContext';
import { UserService } from '../services/userService';

export const StudyPlannerView: React.FC = () => {
  const { currentUser } = useAuth();
  const [tasks, setTasks] = useState<StudyTask[]>(StorageService.getStudyTasks());
  const [selectedDay, setSelectedDay] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // Load from Firestore if user logged in
  useEffect(() => {
    if (currentUser?.uid) {
      UserService.getStudyTasks(currentUser.uid)
        .then((userTasks) => {
          if (userTasks && userTasks.length > 0) {
            setTasks(userTasks);
          }
        })
        .catch(() => {});
    }
  }, [currentUser]);

  // New task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSkill, setTaskSkill] = useState<SkillType>('reading');
  const [taskDay, setTaskDay] = useState('Today');
  const [taskDuration, setTaskDuration] = useState(30);
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high'>('high');

  const days = ['All', 'Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleToggleTask = (id: string) => {
    const target = tasks.find((t) => t.id === id);
    const updated = StorageService.toggleTaskCompleted(id);
    setTasks(updated);
    if (currentUser?.uid && target) {
      UserService.toggleStudyTask(currentUser.uid, id, !target.completed).catch(() => {});
    }
  };

  const handleDeleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    StorageService.saveStudyTasks(updated);
    setTasks(updated);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    const newTask: StudyTask = {
      id: 'task_' + Date.now(),
      title: taskTitle,
      skill: taskSkill,
      day: taskDay,
      durationMinutes: taskDuration,
      completed: false,
      priority: taskPriority,
    };

    const updated = [newTask, ...tasks];
    StorageService.saveStudyTasks(updated);
    setTasks(updated);
    if (currentUser?.uid) {
      UserService.saveStudyTask(currentUser.uid, newTask).catch(() => {});
    }
    setShowAddModal(false);
    setTaskTitle('');
  };

  const filteredTasks = selectedDay === 'All' ? tasks : tasks.filter((t) => t.day === selectedDay);
  const completedCount = tasks.filter((t) => t.completed).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#273B5C]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#477BFA]">Adaptive Curriculum</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C58B]/10 text-[#22C58B] font-bold">
              {completionPercentage}% Complete This Week
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Personalized Study Planner
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4B1C4] mt-1">
            Maintain daily study momentum with targeted module tasks tailored to your exam target.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white text-xs font-bold shadow-md shadow-[#477BFA]/20 flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Study Task</span>
        </button>
      </div>

      {/* Progress & Stats Bar */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#22C58B]/15 text-[#22C58B] flex items-center justify-center font-bold">
            {completionPercentage}%
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Weekly Completion Progress</h3>
            <p className="text-xs text-slate-500 dark:text-[#A4B1C4]">
              {completedCount} of {tasks.length} tasks completed
            </p>
          </div>
        </div>

        <div className="w-full md:w-64 h-3 bg-slate-100 dark:bg-[#101827] rounded-full overflow-hidden border border-slate-200 dark:border-[#273B5C]">
          <div
            style={{ width: `${completionPercentage}%` }}
            className="h-full bg-gradient-to-r from-[#477BFA] to-[#22C58B] transition-all duration-300"
          />
        </div>
      </div>

      {/* Day Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDay(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
              selectedDay === d
                ? 'bg-[#477BFA] text-white'
                : 'bg-white dark:bg-[#17243A] text-slate-600 dark:text-[#A4B1C4] border border-slate-200 dark:border-[#273B5C]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((t) => (
          <div
            key={t.id}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
              t.completed
                ? 'bg-slate-50 dark:bg-[#101827]/40 border-slate-200 dark:border-[#273B5C]/40 opacity-70'
                : 'bg-white dark:bg-[#17243A] border-slate-200 dark:border-[#273B5C] hover:border-[#477BFA]'
            }`}
          >
            <div
              onClick={() => handleToggleTask(t.id)}
              className="flex items-center gap-3.5 flex-1 cursor-pointer"
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                  t.completed
                    ? 'bg-[#22C58B] border-[#22C58B] text-white'
                    : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-[#101827]'
                }`}
              >
                {t.completed && <CheckCircle2 className="w-4 h-4" />}
              </div>

              <div>
                <h4 className={`text-xs sm:text-sm font-bold ${t.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                  {t.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                  <span className="capitalize font-semibold text-[#477BFA]">{t.skill}</span>
                  <span>•</span>
                  <span>{t.day}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {t.durationMinutes} mins
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                t.priority === 'high' ? 'bg-red-500/15 text-red-500' : 'bg-blue-500/15 text-blue-500'
              }`}>
                {t.priority}
              </span>

              <button
                onClick={() => handleDeleteTask(t.id)}
                className="p-1.5 text-slate-400 hover:text-red-500 cursor-pointer transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#17243A] border border-slate-200 dark:border-[#273B5C] p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Add Study Plan Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Task Title</label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Practice Task 2 Essay Structure"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Skill</label>
                  <select
                    value={taskSkill}
                    onChange={(e) => setTaskSkill(e.target.value as SkillType)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="reading">Reading</option>
                    <option value="writing">Writing</option>
                    <option value="listening">Listening</option>
                    <option value="speaking">Speaking</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Day</label>
                  <select
                    value={taskDay}
                    onChange={(e) => setTaskDay(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                  >
                    {days.filter((d) => d !== 'All').map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    min="10"
                    max="180"
                    value={taskDuration}
                    onChange={(e) => setTaskDuration(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-[#273B5C] bg-white dark:bg-[#101827] text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-[#273B5C] text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold rounded-xl bg-[#477BFA] hover:bg-[#3b6edc] text-white"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
