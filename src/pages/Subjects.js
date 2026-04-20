import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Plus, BookOpen, X, CheckCircle2, Circle, Clock, AlertCircle, Trash2 } from 'lucide-react';

const TopicList = ({ subjectId }) => {
  const { topics, setTopics } = useStudy();
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [newTopic, setNewTopic] = useState({
    name: '',
    difficulty: 'Medium',
    status: 'Not Started'
  });

  const subjectTopics = topics.filter(t => t.subjectId === subjectId);

  const handleAddTopic = (e) => {
    e.preventDefault();
    const id = Date.now().toString();
    setTopics([...topics, { ...newTopic, id, subjectId }]);
    setNewTopic({ name: '', difficulty: 'Medium', status: 'Not Started' });
    setShowTopicModal(false);
  };

  const cycleStatus = (topicId) => {
    const statuses = ['Not Started', 'In Progress', 'Completed', 'Needs Revision'];
    setTopics(topics.map(t => {
      if (t.id === topicId) {
        const currentIndex = statuses.indexOf(t.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        return { ...t, status: statuses[nextIndex] };
      }
      return t;
    }));
  };

  const deleteTopic = (topicId) => {
    setTopics(topics.filter(t => t.id !== topicId));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="text-green-500" size={16} />;
      case 'In Progress': return <Clock className="text-blue-500" size={16} />;
      case 'Needs Revision': return <AlertCircle className="text-orange-500" size={16} />;
      default: return <Circle className="text-gray-300" size={16} />;
    }
  };

  return (
    <div className="mt-6 pt-4 border-t border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Topics</h4>
        <button 
          onClick={() => setShowTopicModal(true)}
          className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded-lg transition"
        >
          + Add Topic
        </button>
      </div>

      <div className="space-y-2">
        {subjectTopics.length === 0 ? (
          <p className="text-xs text-gray-400 italic">No topics yet.</p>
        ) : (
          subjectTopics.map(topic => (
            <div key={topic.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl border border-gray-100 hover:border-indigo-200 group transition-all">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => cycleStatus(topic.id)} 
                  className="hover:scale-110 transition-transform"
                >
                  {getStatusIcon(topic.status)}
                </button>
                <div>
                  <span className="text-sm font-medium text-gray-700 block leading-none">{topic.name}</span>
                  <span className="text-[8px] font-bold text-gray-400 uppercase">{topic.status}</span>
                </div>
              </div>
              <button 
                onClick={() => deleteTopic(topic.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 hover:text-red-500 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      {showTopicModal && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-[2px] flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Add New Topic</h2>
            <form onSubmit={handleAddTopic} className="space-y-4">
              <input 
                required
                className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Topic Name"
                value={newTopic.name}
                onChange={(e) => setNewTopic({...newTopic, name: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-3">
                <select 
                  className="border border-gray-200 p-3 rounded-xl text-sm"
                  value={newTopic.difficulty}
                  onChange={(e) => setNewTopic({...newTopic, difficulty: e.target.value})}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <select 
                  className="border border-gray-200 p-3 rounded-xl text-sm"
                  value={newTopic.status}
                  onChange={(e) => setNewTopic({...newTopic, status: e.target.value})}
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Needs Revision">Needs Revision</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowTopicModal(false)} className="flex-1 py-3 text-gray-500 font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const Subjects = () => {
  const { subjects, setSubjects } = useStudy();
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', description: '', color: '#4F46E5' });

  const handleSubjectSubmit = (e) => {
    e.preventDefault();
    const id = Date.now().toString();
    setSubjects([...subjects, { ...newSubject, id }]);
    setNewSubject({ name: '', description: '', color: '#4F46E5' });
    setShowSubjectModal(false);
  };

  const deleteSubject = (id) => {
    if(window.confirm("Delete this subject and all its topics?")) {
      setSubjects(subjects.filter(s => s.id !== id));
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Curriculum</h1>
          <p className="text-gray-500 font-medium mt-1">Organize your study domains and topics.</p>
        </div>
        <button 
          onClick={() => setShowSubjectModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
        >
          <Plus size={20} /> New Subject
        </button>
      </div>

      {subjects.length === 0 ? (
        <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-200">
          <BookOpen className="mx-auto text-gray-300 mb-4" size={40} />
          <h3 className="text-xl font-bold text-gray-800">Your library is empty</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subjects.map((subject) => (
            <div key={subject.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all relative group">
              <button 
                onClick={() => deleteSubject(subject.id)}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-500 transition-all"
              >
                <Trash2 size={18} />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600">
                  <BookOpen size={24} />
                </div>
                <h3 className="text-2xl font-black text-gray-800">{subject.name}</h3>
              </div>
              <p className="text-gray-500 text-sm font-medium mb-6 line-clamp-2">{subject.description}</p>
              <TopicList subjectId={subject.id} />
            </div>
          ))}
        </div>
      )}

      {showSubjectModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2.5rem] p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-gray-900">New Subject</h2>
              <button onClick={() => setShowSubjectModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubjectSubmit} className="space-y-6">
              <input 
                required
                className="w-full bg-gray-50 p-4 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="e.g. Mathematics"
                value={newSubject.name}
                onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
              />
              <textarea 
                className="w-full bg-gray-50 p-4 rounded-2xl h-28 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Description..."
                value={newSubject.description}
                onChange={(e) => setNewSubject({...newSubject, description: e.target.value})}
              />
              <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg">Create</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subjects;