import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Plus, CheckCircle2, Circle, Clock, AlertCircle, X } from 'lucide-react';

const TopicList = ({ subjectId }) => {
  const { topics, setTopics } = useStudy();
  const [showModal, setShowModal] = useState(false);
  const [newTopic, setNewTopic] = useState({
    name: '',
    difficulty: 'Medium',
    status: 'Not Started',
    notes: ''
  });

  const subjectTopics = topics.filter(t => t.subjectId === subjectId);

  const handleAddTopic = (e) => {
    e.preventDefault();
    const id = Date.now().toString();
    setTopics([...topics, { ...newTopic, id, subjectId }]);
    setNewTopic({ name: '', difficulty: 'Medium', status: 'Not Started', notes: '' });
    setShowModal(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="text-green-500" size={18} />;
      case 'In Progress': return <Clock className="text-blue-500" size={18} />;
      case 'Needs Revision': return <AlertCircle className="text-orange-500" size={18} />;
      default: return <Circle className="text-gray-300" size={18} />;
    }
  };

  return (
    <div className="mt-6 pt-6 border-t border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-bold text-gray-700 text-sm uppercase tracking-wider">Topics</h4>
        <button 
          onClick={() => setShowModal(true)}
          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
        >
          <Plus size={14} /> Add Topic
        </button>
      </div>

      <div className="space-y-2">
        {subjectTopics.length === 0 ? (
          <p className="text-xs text-gray-400 italic">No topics added yet.</p>
        ) : (
          subjectTopics.map(topic => (
            <div key={topic.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-transparent hover:border-gray-200 transition-all">
              <div className="flex items-center gap-3">
                {getStatusIcon(topic.status)}
                <div>
                  <p className="text-sm font-medium text-gray-800">{topic.name}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    topic.difficulty === 'Hard' ? 'bg-red-100 text-red-600' : 
                    topic.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {topic.difficulty}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 font-medium">{topic.status}</p>
            </div>
          ))
        )}
      </div>

      {/* Add Topic Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add Topic</h2>
              <button onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleAddTopic} className="space-y-4">
              <input 
                required
                className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Topic Name (e.g. Linked Lists)"
                value={newTopic.name}
                onChange={(e) => setNewTopic({...newTopic, name: e.target.value})}
              />
              <select 
                className="w-full border p-3 rounded-xl outline-none"
                value={newTopic.difficulty}
                onChange={(e) => setNewTopic({...newTopic, difficulty: e.target.value})}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <select 
                className="w-full border p-3 rounded-xl outline-none"
                value={newTopic.status}
                onChange={(e) => setNewTopic({...newTopic, status: e.target.value})}
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Needs Revision">Needs Revision</option>
              </select>
              <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700">
                Save Topic
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopicList;