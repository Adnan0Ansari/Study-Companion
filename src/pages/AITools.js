import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { Cpu, Sparkles, MessageSquare, BookOpen, Layers, Send, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const AITools = () => {
  const { subjects } = useStudy();
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [toolType, setToolType] = useState('summary');

  const generateAIHelp = (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse('');

    setTimeout(() => {
      let mockResponse = "";
      
      if (toolType === 'summary') {
        mockResponse = `SUMMARY: ${prompt}\n\n• Overview: This topic explores the core mechanics of ${prompt}.\n• Key Pillar: Understanding the relationship between theory and application is vital.\n• Takeaway: Focus on the three primary use cases discussed in your curriculum.`;
      } else if (toolType === 'questions') {
        mockResponse = `PRACTICE QUIZ: ${prompt}\n\n1. What is the primary definition of ${prompt}?\n2. List two real-world applications of this concept.\n3. How does this topic integrate with your other subjects?`;
      } else {
        mockResponse = `FLASHCARDS: ${prompt}\n\n[FRONT]: What is the main goal of ${prompt}?\n[BACK]: To optimize learning efficiency through structured review.\n\n[FRONT]: Why revise ${prompt}?\n[BACK]: To ensure long-term retention and mastery.`;
      }

      setResponse(mockResponse);
      setLoading(false);
      toast.success("AI Content Generated!");
    }, 1200);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">AI Assistant</h1>
        <p className="text-gray-500 font-medium">Generate study materials instantly.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[
          { id: 'summary', label: 'Summarizer', icon: BookOpen },
          { id: 'questions', label: 'Practice Quiz', icon: MessageSquare },
          { id: 'flashcards', label: 'Flashcards', icon: Layers },
        ].map((tool) => (
          <button
            key={tool.id}
            onClick={() => { setToolType(tool.id); setResponse(''); }}
            className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 ${
              toolType === tool.id 
              ? 'border-indigo-600 bg-indigo-50 text-indigo-600' 
              : 'border-transparent bg-white text-gray-400 hover:border-gray-200'
            }`}
          >
            <tool.icon size={28} />
            <span className="font-bold text-sm">{tool.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
        <form onSubmit={generateAIHelp} className="relative">
          <textarea
            required
            className="w-full bg-gray-50 border-none p-6 rounded-2xl h-32 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium text-lg resize-none"
            placeholder={`Type a topic name (e.g. "Calculus") to generate a ${toolType}...`}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute bottom-4 right-4 bg-indigo-600 text-white p-4 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </form>

        {response && (
          <div className="mt-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-4 text-indigo-600">
              <Sparkles size={20} />
              <h3 className="font-black uppercase tracking-widest text-xs">AI Generated Result</h3>
            </div>
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed text-lg">
                {response}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AITools;