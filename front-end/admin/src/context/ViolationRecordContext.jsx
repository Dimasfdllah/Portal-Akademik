import React, { createContext, useContext, useState, useEffect } from 'react';

const ViolationRecordContext = createContext();

export const ViolationRecordProvider = ({ children }) => {
  const [violationRecords, setViolationRecords] = useState(() => {
    const saved = localStorage.getItem('violationRecords');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('violationRecords', JSON.stringify(violationRecords));
  }, [violationRecords]);

  const addViolationRecord = (record) => {
    const newRecord = {
      id: Date.now(),
      tanggal: new Date().toISOString().split('T')[0],
      ...record
    };
    setViolationRecords(prev => [newRecord, ...prev]);
  };

  const deleteViolationRecord = (id) => {
    setViolationRecords(prev => prev.filter(r => r.id !== id));
  };

  return (
    <ViolationRecordContext.Provider value={{ 
      violationRecords, 
      addViolationRecord, 
      deleteViolationRecord 
    }}>
      {children}
    </ViolationRecordContext.Provider>
  );
};

export const useViolationRecord = () => useContext(ViolationRecordContext);