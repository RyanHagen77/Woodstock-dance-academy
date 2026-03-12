import React from 'react';
import { instructors } from '../context/DataContext';

const InstructorsPage = () => {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-light mb-6 text-black font-cinzel">
            Our Instructors
          </h1>
          <p className="text-gray-600 text-lg font-jost">
            Experienced professionals dedicated to excellence in dance education
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {instructors.map((instructor, idx) => (
            <div key={idx} className="text-center bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-3xl font-light text-white font-cinzel">
                  {instructor.name.split(' ')[1][0]}
                </span>
              </div>
              <h3 className="text-2xl font-light mb-2 text-black font-cinzel">
                {instructor.name}
              </h3>
              <div className="text-gold mb-4 tracking-wide font-jost">
                {instructor.specialty}
              </div>
              <p className="text-gray-600 leading-relaxed font-jost">
                {instructor.bio}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-10 rounded-lg">
          <h2 className="text-3xl font-light mb-6 text-black font-cinzel">
            Teaching Philosophy
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed font-jost">
            Our instructors are committed to fostering a respectful, disciplined environment where 
            students can develop both technical excellence and artistic expression. Each teacher brings 
            unique expertise in classical ballet technique while maintaining our academy's high standards 
            and unified approach to dance education.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InstructorsPage;
