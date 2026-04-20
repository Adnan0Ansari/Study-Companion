import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Plus, Calendar, Flag, CheckCircle2, Circle, Clock, Filter, Search as SearchIcon } from 'lucide-react';
import { format } from 'date-fns';

const Tasks = () => {
  const { tasks, setTasks, subjects, topics } = useStudy();
  const [activeTab, setActiveTab] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [newTask, setNewTask] = useState({
    title: '',
    subjectId: '',
    topicId: '',
    deadline: format(new Date(), 'yyyy-MM-dd'),
    priority: 'Medium',
    status: 'Pending'
  });

  // Filter Logic for Tabs
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'All') return matchesSearch;
    if (activeTab === 'Pending') return task.status === 'Pending' && matchesSearch;
    if (activeTab === 'Completed') return task.status === 'Completed' && matchesSearch;
    if (activeTab === 'Revision') return task.status === 'Revision' && matchesSearch;
    return matchesSearch;
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    const id = Date.now().toString();
    setTasks([...tasks, { ...newTask, id }]);
    setShowModal(false);
    setNewTask({ title: '', subjectId: '', topicId: '', deadline: format(new Date(), 'yyyy-MM-dd'), priority: 'Medium', status: 'Pending' });
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' } : t));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Study Tasks</h1>
          <p className="text-gray-500 font-medium">What's on the agenda today?</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
        >
          <Plus size={20} /> Create Task
        </button>
      </div>

      {/* Search & Tabs */}
      <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex items-center gap-2 px-4 border-r border-gray-100">
          <SearchIcon className="text-gray-400" size={18} />
          <input 
            className="w-full py-2 outline-none text-sm font-medium"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-1">
          {['All', 'Pending', 'Completed', 'Revision'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab ? 'bg-indigo-50 text-indigo-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-medium">No tasks found in this category.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all group">
              <button onClick={() => toggleTaskStatus(task.id)}>
                {task.status === 'Completed' ? <CheckCircle2 className="text-green-500" /> : <Circle className="text-gray-300 group-hover:text-indigo-400" />}
              </button>
              <div className="flex-1">
                <h3 className={`font-bold ${task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {task.title}
                </h3>
                <div className="flex gap-3 mt-1">
                   <span className="text-[10px] font-bold uppercase text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {subjects.find(s => s.id === task.subjectId)?.name || 'General'}
                   </span>
                   <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase">
                    <Calendar size={12} /> {task.deadline}
                   </span>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                task.priority === 'High' ? 'bg-red-50 text-red-500' : 
                task.priority === 'Medium' ? 'bg-orange-50 text-orange-500' : 'bg-blue-50 text-blue-500'
              }`}>
                {task.priority}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-black mb-6">New Study Task</h2>
            <form onSubmit={handleAddTask} className="space-y-4">
              <input 
                required
                className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Task description..."
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              />
              
              <div className="grid grid-cols-2 gap-4">
                <select 
                  className="bg-gray-50 p-4 rounded-2xl font-bold outline-none text-sm"
                  value={newTask.subjectId}
                  onChange={(e) => setNewTask({...newTask, subjectId: e.target.value})}
                >
                  <option value="">Select Subject</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input 
                  type="date"
                  className="bg-gray-50 p-4 rounded-2xl font-bold outline-none text-sm"
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                />
              </div>

              <select 
                className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none text-sm"
                value={newTask.priority}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 text-gray-500 font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100">Add Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;