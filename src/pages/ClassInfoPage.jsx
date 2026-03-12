import React from 'react';
import { Link } from 'react-router-dom';
import { useData, pricingLevels } from '../context/DataContext';

const ClassInfoPage = () => {
  const { classes } = useData();

  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Header */}
        <div className="relative h-48 mb-16 rounded-lg overflow-hidden bg-gradient-to-r from-gray-800 to-gray-900 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-light text-white font-cinzel">
            Class Information
          </h1>
        </div>

        {/* Pricing Table */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mb-16">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                  <th className="px-8 py-6 text-left text-lg font-light tracking-wide font-cinzel">
                    Level
                  </th>
                  <th className="px-8 py-6 text-left text-lg font-light tracking-wide font-cinzel">
                    Ages
                  </th>
                  <th className="px-8 py-6 text-left text-lg font-light tracking-wide font-cinzel">
                    Classes/Week
                  </th>
                  <th className="px-8 py-6 text-left text-lg font-light tracking-wide font-cinzel">
                    Monthly Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricingLevels.map((level, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-6 text-black font-medium font-cinzel">
                      {level.level}
                    </td>
                    <td className="px-8 py-6 text-gray-700 font-jost">
                      {level.ages}
                    </td>
                    <td className="px-8 py-6 text-gray-700 font-jost">
                      {level.classesPerWeek}
                    </td>
                    <td className="px-8 py-6 text-gold font-semibold font-jost">
                      ${level.monthlyPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Current Schedule */}
        <div>
          <h2 className="text-4xl font-light mb-10 text-black text-center font-cinzel">
            Current Schedule
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map(cls => (
              <div key={cls.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-medium text-black font-cinzel">
                    {cls.name}
                  </h3>
                  <span className="text-gold font-semibold font-jost">
                    ${cls.monthlyPrice}/mo
                  </span>
                </div>

                <div className="space-y-2 mb-4 text-sm font-jost">
                  <div className="flex justify-between text-gray-600">
                    <span>Instructor:</span>
                    <span className="text-black">{cls.instructor}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Schedule:</span>
                    <span className="text-black">{cls.day} at {cls.time}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Ages:</span>
                    <span className="text-black">{cls.ages}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Per Week:</span>
                    <span className="text-black">{cls.classesPerWeek} class{cls.classesPerWeek > 1 ? 'es' : ''}</span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gold rounded-full transition-all"
                      style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 mt-1 block font-jost">
                    {cls.enrolled}/{cls.capacity} enrolled
                  </span>
                </div>

                <Link
                  to="/contact"
                  className="block w-full text-center py-2 border border-gold text-gold hover:bg-gold hover:text-white transition-all rounded text-sm tracking-wide font-jost"
                >
                  Enroll Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassInfoPage;
