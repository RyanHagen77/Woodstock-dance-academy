import React from 'react';

const LocationPage = () => {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-light mb-6 text-black font-cinzel">
            Location
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-light mb-6 text-black font-cinzel">
              Visit Our Studio
            </h2>
            
            <div className="space-y-6 text-gray-700 font-jost">
              <div>
                <h3 className="text-lg font-medium text-black mb-2">Address</h3>
                <p>227 E Calhoun St<br />Woodstock, IL 60098</p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-black mb-2">Phone</h3>
                <p>(815) 555-1234</p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-black mb-2">Email</h3>
                <p>info@woodstockdance.com</p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-black mb-2">Studio Hours</h3>
                <p>
                  Monday - Friday: 3:00 PM - 9:00 PM<br />
                  Saturday: 9:00 AM - 6:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center overflow-hidden">
            {/* Replace with actual Google Maps embed or image */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2956.2559069660516!2d-88.44893618454576!3d42.31476397918799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880f3e6c8e9f8c8d%3A0x8e8e8e8e8e8e8e8e!2sWoodstock%2C%20IL%2060098!5e0!3m2!1sen!2sus!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Woodstock Dance Academy Location"
            />
          </div>
        </div>

        <div className="mt-16 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-light mb-4 text-black font-cinzel">
            Parking Information
          </h2>
          <p className="text-gray-700 font-jost leading-relaxed">
            Free parking is available in the lot behind our building. Street parking is also available 
            on Calhoun Street. During recitals and special events, additional parking may be available 
            at nearby municipal lots.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
