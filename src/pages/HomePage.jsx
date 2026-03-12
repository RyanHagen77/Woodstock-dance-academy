import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative h-[65vh]">
        <div className="absolute inset-0 bg-black">
          {/* Background Image */}
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/hero.png')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>

        <div className="relative h-full flex items-center justify-start px-6 lg:px-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-6 text-white tracking-wide font-cinzel leading-tight">
              Pointe your way to excellence
            </h1>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-black font-cinzel">
              Our Philosophy
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg leading-relaxed mb-6 text-gray-700 font-jost">
                At the Woodstock Dance Academy, we use classical ballet as our primary form of training. 
                We focus on several styles to improve and expand our dancers' technique. These include methods 
                from the French, Italian, Russian, and Danish techniques.
              </p>
              <p className="text-lg leading-relaxed text-gray-700 font-jost">
                As students progress, character, jazz, and contemporary training are added to their repertoire. 
                Our goal is to create well-versed, technically strong dancers who can easily adapt to multiple 
                styles of dance and choreography they may encounter in their future career, whether dancing 
                professionally or not.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-light mb-4 text-black font-cinzel">
                Our Commitment
              </h3>
              <p className="text-lg leading-relaxed text-gray-700 font-jost">
                It is our hope that through this training, our students will feel a higher respect for 
                the performing arts and develop a strong work ethic and passion that will carry beyond 
                their days in the studio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Training Methods */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-black font-cinzel">
              Classical Training Methods
            </h2>
            <p className="text-gray-600 font-jost">
              Drawing from the world's finest ballet traditions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'French Technique', desc: 'Elegant, refined movements with emphasis on artistry and graceful port de bras' },
              { title: 'Italian Technique', desc: 'Virtuosic, athletic approach with focus on precision and technical brilliance' },
              { title: 'Russian Technique', desc: 'Expressive, dramatic style combining strength with fluid movement quality' },
              { title: 'Danish Technique', desc: 'Light, buoyant movements with emphasis on jumps and quick footwork' },
            ].map((method, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-medium mb-3 text-gold font-cinzel">
                  {method.title}
                </h4>
                <p className="text-gray-700 leading-relaxed font-jost">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;