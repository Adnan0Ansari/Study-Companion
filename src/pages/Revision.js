import React from 'react';
import { useStudy } from '../context/StudyContext';
import { RefreshCcw, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-toastify';

const Revision = () => {
  const { topics, subjects } = useStudy();

  // ONLY topics marked "Needs Revision" will show up here.
  // As soon as you cycle the status in Subjects.js, they vanish from this list.
  const revisionNeeded = topics.filter(t => t.status === 'Needs Revision');

  const getSubjectName = (id) => subjects.find(s => s.id === id)?.name || 'General';

  const handleStartSession = () => {
    if (revisionNeeded.length === 0) {
      toast.info("No topics currently need revision!");
      return;
    }
    toast.success(`Session Started! Focus on: ${revisionNeeded[0].name}`);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Revision Planner</h1>
        <p className="text-gray-500 font-medium">Focus only on what needs extra work.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-6">
            <AlertCircle className="text-orange-500" /> Priority Revision
          </h2>
          
          {revisionNeeded.length === 0 ? (
            <div className="bg-white p-10 rounded-[2rem] border border-gray-100 text-center">
              <CheckCircle className="mx-auto text-green-400 mb-4" size={40} />
              <p className="text-gray-500 font-bold">Clear! Nothing marked for revision.</p>
            </div>
          ) : (
            revisionNeeded.map(topic => (
              <div key={topic.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-indigo-200 transition-all">
                <div>
                  <span className="text-[10px] font-black uppercase text-indigo-500 mb-1 block">
                    {getSubjectName(topic.subjectId)}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800">{topic.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-md font-bold uppercase bg-orange-100 text-orange-600">
                      Needs Revision
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Due Today</p>
                  <p className="text-sm font-black text-gray-700">
                    {format(new Date(), 'MMM dd')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-indigo-900 rounded-[2.5rem] p-8 text-white h-fit sticky top-8 shadow-2xl shadow-indigo-200">
          <RefreshCcw className="text-indigo-400 mb-4" size={32} />
          <h2 className="text-2xl font-black mb-4">Revision Strategy</h2>
          <p className="text-indigo-200 text-sm mb-6">
            Change a topic's status in the <strong>Subjects</strong> tab to move it in or out of this list.
          </p>
          <button 
            onClick={handleStartSession}
            className="w-full py-4 bg-white text-indigo-900 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all active:scale-95"
          >
            Start Session <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Revision;