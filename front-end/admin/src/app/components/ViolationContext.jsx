import React, { createContext, useContext, useState, useEffect } from 'react';
 
const ViolationContext = createContext();
 
const initialViolationTypes = [
  { id: '1', name: 'Terlambat Masuk Kelas', category: 'Minor', points: 5 },
  { id: '2', name: 'Tidak Mengerjakan Tugas', category: 'Minor', points: 10 },
  { id: '3', name: 'Tidak Memakai Seragam Lengkap', category: 'Moderate', points: 15 },
  { id: '4', name: 'Membuat Keributan di Kelas', category: 'Moderate', points: 20 },
  { id: '5', name: 'Tidak Masuk Tanpa Keterangan', category: 'Major', points: 25 },
  { id: '6', name: 'Merokok di Area Sekolah', category: 'Major', points: 50 },
  { id: '7', name: 'Berkelahi', category: 'Major', points: 75 },
];
 
export const ViolationProvider = ({ children }) => {
  const [violationTypes, setViolationTypes] = useState(() => {
    const saved = localStorage.getItem('violationTypes');
    return saved ? JSON.parse(saved) : initialViolationTypes;
  });
 
  useEffect(() => {
    localStorage.setItem('violationTypes', JSON.stringify(violationTypes));
  }, [violationTypes]);
 
  const addViolationType = (newType) => {
    const typeWithId = { ...newType, id: Date.now().toString() };
    setViolationTypes(prev => [...prev, typeWithId]);
  };
 
  const updateViolationType = (id, updatedData) => {
    setViolationTypes(prev =>
      prev.map(type => (type.id === id ? { ...type, ...updatedData } : type))
    );
  };
 
  const deleteViolationType = (id) => {
    setViolationTypes(prev => prev.filter(type => type.id !== id));
  };
 
  const getViolationTypeById = (id) => {
    return violationTypes.find(type => type.id === id);
  };
 
  return (
<ViolationContext.Provider
      value={{
        violationTypes,
        addViolationType,
        updateViolationType,
        deleteViolationType,
        getViolationTypeById,
      }}
>
      {children}
</ViolationContext.Provider>
  );
};
 
export const useViolation = () => {
  const context = useContext(ViolationContext);
  if (!context) {
    throw new Error('useViolation harus digunakan di dalam ViolationProvider');
  }
  return context;
};