import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

const initialStudents = [
  { id: 1, name: 'Emma Thompson', age: 12, level: 'Level 3', email: 'emma@example.com', phone: '555-0101', enrolled: ['Ballet Technique', 'Pointe'] },
  { id: 2, name: 'Sophia Chen', age: 15, level: 'Level 5', email: 'sophia@example.com', phone: '555-0102', enrolled: ['Advanced Ballet', 'Contemporary'] },
  { id: 3, name: 'Olivia Martinez', age: 10, level: 'Level 2', email: 'olivia@example.com', phone: '555-0103', enrolled: ['Ballet Technique'] },
];

const initialClasses = [
  { id: 1, name: 'Level 1 Ballet', instructor: 'Ms. Anderson', day: 'Monday', time: '4:00 PM', ages: '5-7', classesPerWeek: 1, monthlyPrice: 70, capacity: 12, enrolled: 9 },
  { id: 2, name: 'Level 2 Ballet', instructor: 'Ms. Anderson', day: 'Tuesday', time: '4:30 PM', ages: '7-9', classesPerWeek: 2, monthlyPrice: 130, capacity: 12, enrolled: 10 },
  { id: 3, name: 'Level 3 Ballet', instructor: 'Mr. Rivera', day: 'Wednesday', time: '5:00 PM', ages: '9-11', classesPerWeek: 3, monthlyPrice: 170, capacity: 12, enrolled: 8 },
  { id: 4, name: 'Level 4 Ballet', instructor: 'Ms. Johnson', day: 'Thursday', time: '5:30 PM', ages: '12-13', classesPerWeek: 4, monthlyPrice: 210, capacity: 10, enrolled: 7 },
  { id: 5, name: 'Level 5 Ballet', instructor: 'Ms. Anderson', day: 'Friday', time: '6:00 PM', ages: '13+', classesPerWeek: 5, monthlyPrice: 250, capacity: 10, enrolled: 6 },
  { id: 6, name: 'Contemporary', instructor: 'Mr. Rivera', day: 'Saturday', time: '10:00 AM', ages: 'All', classesPerWeek: 1, monthlyPrice: 85, capacity: 15, enrolled: 12 },
  { id: 7, name: 'Character Dance', instructor: 'Ms. Johnson', day: 'Saturday', time: '2:00 PM', ages: '10+', classesPerWeek: 1, monthlyPrice: 85, capacity: 12, enrolled: 8 },
];

export const instructors = [
  { name: 'Ms. Anderson', specialty: 'Classical Ballet', bio: 'Trained in Vaganova and Royal Academy methods with 20+ years of professional experience' },
  { name: 'Mr. Rivera', specialty: 'Contemporary & Modern', bio: 'Former principal dancer with extensive choreography background' },
  { name: 'Ms. Johnson', specialty: 'Character & Jazz', bio: 'Specializes in character dance and cross-training for classical dancers' },
];

export const pricingLevels = [
  { level: 'Level 1', ages: '5-7', classesPerWeek: 1, monthlyPrice: 70 },
  { level: 'Level 2', ages: '7-9', classesPerWeek: 2, monthlyPrice: 130 },
  { level: 'Level 3', ages: '9-11', classesPerWeek: 3, monthlyPrice: 170 },
  { level: 'Level 4', ages: '12-13', classesPerWeek: 4, monthlyPrice: 210 },
  { level: 'Level 5', ages: '13+', classesPerWeek: 5, monthlyPrice: 250 },
];

export function DataProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const [classes, setClasses] = useState(initialClasses);
  const [isAdmin, setIsAdmin] = useState(false);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: students.length + 1 }]);
  };

  const updateStudent = (id, updatedData) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const addClass = (newClass) => {
    setClasses([...classes, { ...newClass, id: classes.length + 1 }]);
  };

  const updateClass = (id, updatedData) => {
    setClasses(classes.map(c => c.id === id ? { ...c, ...updatedData } : c));
  };

  const deleteClass = (id) => {
    setClasses(classes.filter(c => c.id !== id));
  };

  const login = (password) => {
    if (password === 'dance2024') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
  };

  const value = {
    students,
    classes,
    isAdmin,
    addStudent,
    updateStudent,
    deleteStudent,
    addClass,
    updateClass,
    deleteClass,
    login,
    logout,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}
