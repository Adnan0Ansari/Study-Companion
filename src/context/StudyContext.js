import React, { createContext, useState, useContext, useEffect } from 'react';

const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
  // Main Data States
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Helper to save to LocalStorage (so your data doesn't vanish on refresh)
  useEffect(() => {
    const savedSubjects = JSON.parse(localStorage.getItem('subjects')) || [];
    const savedTopics = JSON.parse(localStorage.getItem('topics')) || [];
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    setSubjects(savedSubjects);
    setTopics(savedTopics);
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
    localStorage.setItem('topics', JSON.stringify(topics));
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [subjects, topics, tasks]);

  return (
    <StudyContext.Provider value={{ 
      subjects, setSubjects, 
      topics, setTopics, 
      tasks, setTasks,
      loading, setLoading
    }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => useContext(StudyContext);
