import React from 'react';
import { useStudy } from '../context/StudyContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { CheckCircle, Clock, Book, Target, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { tasks, subjects, topics } = useStudy();

  // 1. Calculate Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  const revisionTasks = tasks.filter(t => t.status === 'Revision').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // 2. Prepare Data for Chart (Tasks per Subject)
  const chartData = subjects.map(subject => ({
    name: subject.name,
    count: tasks.filter(t => t.subjectId === subject.id).length,
    color: subject.color
  }));

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-2xl ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">{label}</p>
          <h2 className="text-3xl font-black text-gray-800">{value}</h2>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Welcome Back!</h1>
        <p className="text-gray-500 font-medium mt-1">Here is how your learning journey looks today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={Book} label="Subjects" value={subjects.length} color="bg-indigo-500" />
        <StatCard icon={Target} label="Total Tasks" value={totalTasks} color="bg-blue-500" />
        <StatCard icon={CheckCircle} label="Completed" value={completedTasks} color="bg-green-500" />
        <StatCard icon={Clock} label="Pending" value={pendingTasks} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
              <TrendingUp className="text-indigo-600" /> Subject Workload
            </h3>
          </div>
          <div className="h-[300px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af'}} />
                  <Tooltip 
                    cursor={{fill: '#f9fafb'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={40}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#4F46E5'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-400 italic">
                Add subjects and tasks to see your analytics.
              </div>
            )}
          </div>
        </div>

        {/* Completion Circular Progress */}
        <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white flex flex-col items-center justify-center relative overflow-hidden shadow-xl shadow-indigo-200">
          <div className="relative z-10 text-center">
            <h3 className="text-lg font-bold mb-2">Overall Progress</h3>
            <div className="text-7xl font-black mb-4">{completionRate}%</div>
            <p className="text-indigo-100 text-sm font-medium px-4">
              {completionRate === 100 ? "Amazing! You've cleared your list." : "Keep pushing toward your goals!"}
            </p>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;