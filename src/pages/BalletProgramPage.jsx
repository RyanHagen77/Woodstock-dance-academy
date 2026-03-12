import React from 'react';

const BalletProgramPage = () => {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Header */}
        <div 
          className="relative h-64 md:h-72 mb-16 rounded-lg overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url('/ballet-header.jpg')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-start px-10 pb-8">
            <h1 className="text-5xl md:text-6xl font-light text-white font-cinzel drop-shadow-lg">
              Ballet Program
            </h1>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-light mb-8 text-black font-cinzel">
            What We Teach
          </h2>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-jost">
            <p>
              At the Woodstock Dance Academy, we use classical ballet as our primary form of training. 
              We focus on several styles to improve and expand our dancers' technique. These include 
              methods from the French, Italian, Russian, and Danish techniques. As students progress, 
              character, jazz, and contemporary training are added to their repertoire.
            </p>
            <p>
              Our goal is to create well-versed, technically strong dancers who can easily adapt to 
              multiple styles of dance and choreography that they may encounter in their future career, 
              whether dancing professionally or not.
            </p>
            <p>
              It is our hope that through this training, our students will feel a higher respect for 
              the performing arts and develop a strong work ethic and passion that will carry beyond 
              their days in the studio.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { title: 'French Technique', desc: 'Elegant, refined movements with emphasis on artistry and graceful port de bras' },
            { title: 'Italian Technique', desc: 'Virtuosic, athletic approach with focus on precision and technical brilliance' },
            { title: 'Russian Technique (Vaganova)', desc: 'Expressive, dramatic style combining strength with fluid movement quality' },
            { title: 'Danish Technique (Bournonville)', desc: 'Light, buoyant movements with emphasis on jumps and quick footwork' },
          ].map((method, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-lg">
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
    </div>
  );
};

export default BalletProgramPage;