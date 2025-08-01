import React from 'react';

export const AboutSection = () => {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">About BillManager</h2>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          BillManager is your trusted solution for seamless, secure, and fast utility bill payments.
          Designed with simplicity and security in mind, our platform empowers users to manage their electricity,
          water, gas, and internet bills in one place — anytime, from anywhere.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">🔐 Security First</h3>
            <p className="text-gray-600">
              We implement industry-grade encryption, ensuring your transactions and data remain completely safe.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold text-green-600 mb-2">⚡ Fast & Reliable</h3>
            <p className="text-gray-600">
              Our system processes payments in real-time with instant confirmation and accessible bill history.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold text-purple-600 mb-2">🌐 Wide Utility Coverage</h3>
            <p className="text-gray-600">
              From DESCO to WASA, we’ve partnered with major providers to give you a complete billing solution.
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <blockquote className="italic text-gray-500 border-l-4 border-blue-400 pl-4 text-lg">
            “Our vision is to simplify utility management for every household and business in Bangladesh. With
            BillManager, you’re always in control of your expenses.”
          </blockquote>
        </div>
      </div>
    </section>
  );
};


