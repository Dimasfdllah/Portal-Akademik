import React, { createContext, useContext, useState, useEffect } from 'react';
 
const StudentContext = createContext();
 
const initialStudents = [
  {
    id: 1,
    nis: '2024001',
    name: 'Ahmad Rizki Pratama',
    gender: 'L',
    class: 'XI-A',
    status: 'Aktif',
    totalPoints: 45,
    dateOfBirth: '2008-05-15',
    address: 'Jl. Gatot Subroto No. 123, Medan',
    parentName: 'Budi Pratama',
    parentPhone: '081234567890',
    email: 'ahmad.rizki@student.com',
    religion: 'Islam',
    placeOfBirth: 'Medan'
  },
  {
    id: 2,
    nis: '2024002',
    name: 'Siti Nurhaliza',
    gender: 'P',
    class: 'X-B',
    status: 'Aktif',
    totalPoints: 30,
    dateOfBirth: '2009-03-22',
    address: 'Jl. Sisingamangaraja No. 45, Medan',
    parentName: 'Halim Santoso',
    parentPhone: '081234567891',
    email: 'siti.nurhaliza@student.com',
    religion: 'Islam',
    placeOfBirth: 'Medan'
  },
  {
    id: 3,
    nis: '2024003',
    name: 'Budi Setiawan',
    gender: 'L',
    class: 'XII-A',
    status: 'Aktif',
    totalPoints: 65,
    dateOfBirth: '2007-08-10',
    address: 'Jl. Sudirman No. 78, Medan',
    parentName: 'Setiawan Wijaya',
    parentPhone: '081234567892',
    email: 'budi.setiawan@student.com',
    religion: 'Kristen Protestan',
    placeOfBirth: 'Medan'
  },
  {
    id: 4,
    nis: '2024004',
    name: 'Dewi Lestari',
    gender: 'P',
    class: 'XI-B',
    status: 'Aktif',
    totalPoints: 55,
    dateOfBirth: '2008-11-05',
    address: 'Jl. Thamrin No. 56, Medan',
    parentName: 'Lestari Wati',
    parentPhone: '081234567893',
    email: 'dewi.lestari@student.com',
    religion: 'Islam',
    placeOfBirth: 'Medan'
  },
  {
    id: 5,
    nis: '2024005',
    name: 'Fikri Akbar',
    gender: 'L',
    class: 'X-A',
    status: 'Aktif',
    totalPoints: 80,
    dateOfBirth: '2009-02-28',
    address: 'Jl. Gatot Subroto No. 200, Medan',
    parentName: 'Akbar Santoso',
    parentPhone: '081234567894',
    email: 'fikri.akbar@student.com',
    religion: 'Islam',
    placeOfBirth: 'Medan'
  }
];
 
export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : initialStudents;
  });
 
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);
 
  const addStudent = (newStudent) => {
    const studentWithId = { ...newStudent, id: Date.now(), totalPoints: 0 };
    setStudents(prev => [...prev, studentWithId]);
  };
 
  const updateStudent = (id, updatedData) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };
 
  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };
 
  const updateStudentPoints = (studentId, pointsToAdd) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === studentId
          ? { ...student, totalPoints: Math.max(0, (student.totalPoints || 0) + pointsToAdd) }
          : student
      )
    );
  };
 
  // Helper untuk Dashboard
  const getTotalStudents = () => students.length;
  const getStudentsNearingLimit = () => students.filter(s => s.totalPoints >= 80 && s.totalPoints < 100).length;
  const getStudentsOverLimit = () => students.filter(s => s.totalPoints >= 100).length;
 
  return (
<StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        updateStudentPoints,
        getTotalStudents,
        getStudentsNearingLimit,
        getStudentsOverLimit
      }}
>
      {children}
</StudentContext.Provider>
  );
};
 
export const useStudent = () => useContext(StudentContext);