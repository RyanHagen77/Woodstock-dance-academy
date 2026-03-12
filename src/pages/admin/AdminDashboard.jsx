import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, Clock, Star, Plus, Trash2, Edit2, Save, LogOut } from 'lucide-react';
import { useData } from '../../context/DataContext';

const AdminDashboard = () => {
  const {
    students,
    classes,
    isAdmin,
    addStudent,
    updateStudent,
    deleteStudent,
    addClass,
    updateClass,
    deleteClass,
    logout
  } = useData();
  
  const navigate = useNavigate();
  
  const [editingStudent, setEditingStudent] = useState(null);
  const [editingClass, setEditingClass] = useState(null);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', age: '', level: '', email: '', phone: '', enrolled: [] });
  const [newClass, setNewClass] = useState({ name: '', instructor: '', day: '', time: '', ages: '', classesPerWeek: '', monthlyPrice: '', capacity: '', enrolled: 0 });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin');
    }
  }, [isAdmin, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddStudent = () => {
    if (newStudent.name && newStudent.age && newStudent.level) {
      addStudent(newStudent);
      setNewStudent({ name: '', age: '', level: '', email: '', phone: '', enrolled: [] });
      setShowAddStudent(false);
    }
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id);
    }
  };

  const handleUpdateStudent = (id) => {
    const updatedData = {
      name: document.getElementById(`name-${id}`).value,
      age: document.getElementById(`age-${id}`).value,
      level: document.getElementById(`level-${id}`).value,
      email: document.getElementById(`email-${id}`).value,
      phone: document.getElementById(`phone-${id}`).value,
    };
    updateStudent(id, updatedData);
    setEditingStudent(null);
  };

  const handleAddClass = () => {
    if (newClass.name && newClass.instructor && newClass.day) {
      addClass(newClass);
      setNewClass({ name: '', instructor: '', day: '', time: '', ages: '', classesPerWeek: '', monthlyPrice: '', capacity: '', enrolled: 0 });
      setShowAddClass(false);
    }
  };

  const handleDeleteClass = (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      deleteClass(id);
    }
  };

  const handleUpdateClass = (id) => {
    const updatedData = {
      name: document.getElementById(`cname-${id}`).value,
      instructor: document.getElementById(`cinst-${id}`).value,
      day: document.getElementById(`cday-${id}`).value,
      time: document.getElementById(`ctime-${id}`).value,
      ages: document.getElementById(`cages-${id}`).value,
      monthlyPrice: parseInt(document.getElementById(`cprice-${id}`).value),
      capacity: parseInt(document.getElementById(`ccap-${id}`).value),
    };
    updateClass(id, updatedData);
    setEditingClass(null);
  };

  const totalEnrollments = classes.reduce((sum, c) => sum + c.enrolled, 0);
  const totalCapacity = classes.reduce((sum, c) => sum + c.capacity, 0);
  const capacityPercent = Math.round((totalEnrollments / totalCapacity) * 100);

  return (
    <div className="bg-gray-50 min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-light text-black font-cinzel">
            Admin Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-all rounded-md font-jost"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
            <Users size={32} className="text-gold" />
            <div>
              <div className="text-3xl font-bold text-black">{students.length}</div>
              <div className="text-sm text-gray-600 font-jost">Total Students</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
            <Calendar size={32} className="text-gold" />
            <div>
              <div className="text-3xl font-bold text-black">{classes.length}</div>
              <div className="text-sm text-gray-600 font-jost">Active Classes</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
            <Clock size={32} className="text-gold" />
            <div>
              <div className="text-3xl font-bold text-black">{totalEnrollments}</div>
              <div className="text-sm text-gray-600 font-jost">Total Enrollments</div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
            <Star size={32} className="text-gold" />
            <div>
              <div className="text-3xl font-bold text-black">{capacityPercent}%</div>
              <div className="text-sm text-gray-600 font-jost">Capacity</div>
            </div>
          </div>
        </div>

        {/* Students Section */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-light text-black font-cinzel">Students</h2>
            <button
              onClick={() => setShowAddStudent(true)}
              className="flex items-center gap-2 px-6 py-2 bg-gold text-white hover:bg-gold-dark transition-all rounded-md font-jost"
            >
              <Plus size={18} /> Add Student
            </button>
          </div>

          {showAddStudent && (
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl mb-4 font-cinzel">Add New Student</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input placeholder="Full Name" value={newStudent.name} onChange={(e) => setNewStudent({...newStudent, name: e.target.value})} className="px-4 py-2 border rounded" />
                <input type="number" placeholder="Age" value={newStudent.age} onChange={(e) => setNewStudent({...newStudent, age: e.target.value})} className="px-4 py-2 border rounded" />
                <select value={newStudent.level} onChange={(e) => setNewStudent({...newStudent, level: e.target.value})} className="px-4 py-2 border rounded">
                  <option value="">Select Level</option>
                  {['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5'].map(l => <option key={l}>{l}</option>)}
                </select>
                <input type="email" placeholder="Email" value={newStudent.email} onChange={(e) => setNewStudent({...newStudent, email: e.target.value})} className="px-4 py-2 border rounded" />
                <input type="tel" placeholder="Phone" value={newStudent.phone} onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})} className="px-4 py-2 border rounded" />
              </div>
              <div className="flex gap-4">
                <button onClick={handleAddStudent} className="px-6 py-2 bg-gold text-white rounded hover:bg-gold-dark flex items-center gap-2"><Save size={18} />Save</button>
                <button onClick={() => setShowAddStudent(false)} className="px-6 py-2 border rounded hover:bg-gray-100">Cancel</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  {['Name', 'Age', 'Level', 'Email', 'Phone', 'Enrolled Classes', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-sm font-medium text-gray-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id} className="border-b hover:bg-gray-50">
                    {editingStudent === student.id ? (
                      <>
                        <td className="px-4 py-3"><input defaultValue={student.name} id={`name-${student.id}`} className="px-2 py-1 border rounded w-full" /></td>
                        <td className="px-4 py-3"><input type="number" defaultValue={student.age} id={`age-${student.id}`} className="px-2 py-1 border rounded w-16" /></td>
                        <td className="px-4 py-3">
                          <select defaultValue={student.level} id={`level-${student.id}`} className="px-2 py-1 border rounded">
                            {['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Level 5'].map(l => <option key={l}>{l}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3"><input type="email" defaultValue={student.email} id={`email-${student.id}`} className="px-2 py-1 border rounded w-full" /></td>
                        <td className="px-4 py-3"><input type="tel" defaultValue={student.phone} id={`phone-${student.id}`} className="px-2 py-1 border rounded w-full" /></td>
                        <td className="px-4 py-3 text-sm">{student.enrolled.join(', ')}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => handleUpdateStudent(student.id)} className="text-gold hover:text-gold-dark">
                            <Save size={16} />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3 font-medium">{student.name}</td>
                        <td className="px-4 py-3">{student.age}</td>
                        <td className="px-4 py-3"><span className="px-2 py-1 bg-gray-100 rounded text-sm">{student.level}</span></td>
                        <td className="px-4 py-3 text-sm">{student.email}</td>
                        <td className="px-4 py-3 text-sm">{student.phone}</td>
                        <td className="px-4 py-3 text-sm">{student.enrolled.join(', ')}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => setEditingStudent(student.id)} className="text-gray-600 hover:text-gold mr-3"><Edit2 size={16} /></button>
                          <button onClick={() => handleDeleteStudent(student.id)} className="text-gray-600 hover:text-red-600"><Trash2 size={16} /></button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Classes Section */}
        <div className="bg-white rounded-lg shadow p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-light text-black font-cinzel">Classes</h2>
            <button
              onClick={() => setShowAddClass(true)}
              className="flex items-center gap-2 px-6 py-2 bg-gold text-white hover:bg-gold-dark transition-all rounded-md font-jost"
            >
              <Plus size={18} /> Add Class
            </button>
          </div>

          {showAddClass && (
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl mb-4 font-cinzel">Add New Class</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input placeholder="Class Name" value={newClass.name} onChange={(e) => setNewClass({...newClass, name: e.target.value})} className="px-4 py-2 border rounded" />
                <input placeholder="Instructor" value={newClass.instructor} onChange={(e) => setNewClass({...newClass, instructor: e.target.value})} className="px-4 py-2 border rounded" />
                <select value={newClass.day} onChange={(e) => setNewClass({...newClass, day: e.target.value})} className="px-4 py-2 border rounded">
                  <option value="">Select Day</option>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => <option key={d}>{d}</option>)}
                </select>
                <input type="time" value={newClass.time} onChange={(e) => setNewClass({...newClass, time: e.target.value})} className="px-4 py-2 border rounded" />
                <input placeholder="Ages (e.g., 5-7)" value={newClass.ages} onChange={(e) => setNewClass({...newClass, ages: e.target.value})} className="px-4 py-2 border rounded" />
                <input type="number" placeholder="Classes per Week" value={newClass.classesPerWeek} onChange={(e) => setNewClass({...newClass, classesPerWeek: parseInt(e.target.value)})} className="px-4 py-2 border rounded" />
                <input type="number" placeholder="Monthly Price" value={newClass.monthlyPrice} onChange={(e) => setNewClass({...newClass, monthlyPrice: parseInt(e.target.value)})} className="px-4 py-2 border rounded" />
                <input type="number" placeholder="Capacity" value={newClass.capacity} onChange={(e) => setNewClass({...newClass, capacity: parseInt(e.target.value)})} className="px-4 py-2 border rounded" />
              </div>
              <div className="flex gap-4">
                <button onClick={handleAddClass} className="px-6 py-2 bg-gold text-white rounded hover:bg-gold-dark flex items-center gap-2"><Save size={18} />Save</button>
                <button onClick={() => setShowAddClass(false)} className="px-6 py-2 border rounded hover:bg-gray-100">Cancel</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  {['Class Name', 'Instructor', 'Day', 'Time', 'Ages', 'Price', 'Enrollment', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-sm font-medium text-gray-700">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {classes.map(cls => (
                  <tr key={cls.id} className="border-b hover:bg-gray-50">
                    {editingClass === cls.id ? (
                      <>
                        <td className="px-4 py-3"><input defaultValue={cls.name} id={`cname-${cls.id}`} className="px-2 py-1 border rounded w-full" /></td>
                        <td className="px-4 py-3"><input defaultValue={cls.instructor} id={`cinst-${cls.id}`} className="px-2 py-1 border rounded w-full" /></td>
                        <td className="px-4 py-3">
                          <select defaultValue={cls.day} id={`cday-${cls.id}`} className="px-2 py-1 border rounded">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => <option key={d}>{d}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3"><input defaultValue={cls.time} id={`ctime-${cls.id}`} className="px-2 py-1 border rounded w-24" /></td>
                        <td className="px-4 py-3"><input defaultValue={cls.ages} id={`cages-${cls.id}`} className="px-2 py-1 border rounded w-16" /></td>
                        <td className="px-4 py-3"><input type="number" defaultValue={cls.monthlyPrice} id={`cprice-${cls.id}`} className="px-2 py-1 border rounded w-20" /></td>
                        <td className="px-4 py-3"><input type="number" defaultValue={cls.capacity} id={`ccap-${cls.id}`} className="px-2 py-1 border rounded w-16" /></td>
                        <td className="px-4 py-3">
                          <button onClick={() => handleUpdateClass(cls.id)} className="text-gold hover:text-gold-dark">
                            <Save size={16} />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3 font-medium">{cls.name}</td>
                        <td className="px-4 py-3">{cls.instructor}</td>
                        <td className="px-4 py-3">{cls.day}</td>
                        <td className="px-4 py-3 text-sm">{cls.time}</td>
                        <td className="px-4 py-3 text-sm">{cls.ages}</td>
                        <td className="px-4 py-3 text-gold font-semibold">${cls.monthlyPrice}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm">{cls.enrolled}/{cls.capacity}</span>
                            <div className="h-1.5 w-20 bg-gray-200 rounded-full">
                              <div className="h-full bg-gold rounded-full" style={{width: `${(cls.enrolled/cls.capacity)*100}%`}} />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button onClick={() => setEditingClass(cls.id)} className="text-gray-600 hover:text-gold mr-3"><Edit2 size={16} /></button>
                          <button onClick={() => handleDeleteClass(cls.id)} className="text-gray-600 hover:text-red-600"><Trash2 size={16} /></button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
