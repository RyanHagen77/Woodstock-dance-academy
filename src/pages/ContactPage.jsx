import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    level: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, you'd send this to your backend or email service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', level: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-light mb-6 text-black font-cinzel">
            Contact Us
          </h1>
          <p className="text-gray-600 text-lg font-jost">
            We'd love to hear from you
          </p>
        </div>

        {submitted && (
          <div className="mb-8 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center font-jost">
            Thank you for your message! We'll get back to you shortly.
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-10">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-jost">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 font-jost">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 font-jost">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 font-jost">
                Interested Level
              </label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
              >
                <option value="">Choose a level</option>
                <option value="level1">Level 1 (Ages 5-7)</option>
                <option value="level2">Level 2 (Ages 7-9)</option>
                <option value="level3">Level 3 (Ages 9-11)</option>
                <option value="level4">Level 4 (Ages 12-13)</option>
                <option value="level5">Level 5 (Ages 13+)</option>
                <option value="other">Other / General Inquiry</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 font-jost">
                Your Message *
              </label>
              <textarea
                name="message"
                required
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold font-jost"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gold text-white hover:bg-gold-dark transition-all duration-300 rounded-md text-sm tracking-widest font-medium uppercase font-jost"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-medium text-black mb-2 font-cinzel">Phone</h3>
            <p className="text-gray-600 font-jost">(815) 555-1234</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-medium text-black mb-2 font-cinzel">Email</h3>
            <p className="text-gray-600 font-jost">info@woodstockdance.com</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-medium text-black mb-2 font-cinzel">Address</h3>
            <p className="text-gray-600 font-jost">227 E Calhoun St<br />Woodstock, IL 60098</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
