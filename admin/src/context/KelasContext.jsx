import React, { createContext, useContext, useState, useEffect } from 'react';
 
const KelasContext = createContext();
 
const initialKelas = [
  { id: 1, namaKelas: 'X IPA 1', jumlahSiswa: 35, waliKelas: 'Dra. Siti Aminah, M.Pd.' },
  { id: 2, namaKelas: 'X IPA 2', jumlahSiswa: 32, waliKelas: 'Ahmad Fauzi, S.Pd.' },
  { id: 3, namaKelas: 'X IPS 1', jumlahSiswa: 30, waliKelas: 'Rina Marlina, S.Pd., M.Si.' },
  { id: 4, namaKelas: 'XI IPA 1', jumlahSiswa: 33, waliKelas: 'Prof. Dr. Maria Ulfa, M.Pd.' },
  { id: 5, namaKelas: 'XI IPA 2', jumlahSiswa: 28, waliKelas: 'Dewi Lestari, S.Pd.' },
  { id: 6, namaKelas: 'XII IPA 1', jumlahSiswa: 31, waliKelas: 'Budi Santoso, S.Pd.' },
];
 
export const KelasProvider = ({ children }) => {
  const [kelasList, setKelasList] = useState(() => {
    const saved = localStorage.getItem('kelasList');
    return saved ? JSON.parse(saved) : initialKelas;
  });
 
  useEffect(() => {
    localStorage.setItem('kelasList', JSON.stringify(kelasList));
  }, [kelasList]);
 
  const addKelas = (newKelas) => {
    const kelasWithId = { ...newKelas, id: Date.now() };
    setKelasList(prev => [...prev, kelasWithId]);
  };
 
  const updateKelas = (id, updatedData) => {
    setKelasList(prev => prev.map(k => k.id === id ? { ...k, ...updatedData } : k));
  };
 
  const deleteKelas = (id) => {
    setKelasList(prev => prev.filter(k => k.id !== id));
  };
 
  const getKelasNames = () => kelasList.map(k => k.namaKelas).sort();
 
  return (
<KelasContext.Provider value={{ kelasList, addKelas, updateKelas, deleteKelas, getKelasNames }}>
      {children}
</KelasContext.Provider>
  );
};
 
export const useKelas = () => useContext(KelasContext);