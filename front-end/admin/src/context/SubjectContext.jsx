import React, { createContext, useContext, useState, useEffect } from 'react';

const SubjectContext = createContext();

const initialSubjects = [
  { id: 1, kode: 'MP001', nama: 'Matematika', guruPengampu: 'Dra. Siti Aminah, M.Pd.' },
  { id: 2, kode: 'MP002', nama: 'Bahasa Indonesia', guruPengampu: 'Ahmad Fauzi, S.Pd.' },
  { id: 3, kode: 'MP003', nama: 'Fisika', guruPengampu: 'Rina Marlina, S.Pd., M.Si.' },
  { id: 4, kode: 'MP004', nama: 'Kimia', guruPengampu: 'Prof. Dr. Maria Ulfa, M.Pd.' },
];

export const SubjectProvider = ({ children }) => {
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = (newSubject) => {
    const subjectWithId = { ...newSubject, id: Date.now() };
    setSubjects(prev => [...prev, subjectWithId]);
  };

  const updateSubject = (id, updatedData) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteSubject = (id) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  return (
    <SubjectContext.Provider value={{ subjects, addSubject, updateSubject, deleteSubject }}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubject = () => useContext(SubjectContext);