import React from 'react';

 const reviews = [
  {
    name: 'Rahim Uddin',
    role: 'Freelancer',
    comment:
      'BillManager made my life easier. I can pay all my utility bills from one place without worrying about deadlines.',
    avatar: 'https://i.ibb.co/j8LRh2V/avatar1.png',
  },
  {
    name: 'Salma Khatun',
    role: 'Small Business Owner',
    comment:
      'Secure, fast, and very user-friendly. The bill history feature helps me keep track of expenses for my shop.',
    avatar: 'https://i.ibb.co/vjmvZ6d/avatar2.png',
  },
  {
    name: 'Tariq Hasan',
    role: 'IT Professional',
    comment:
      'I’ve used other platforms, but this one stands out with its simplicity and real-time updates. Highly recommend!',
    avatar: 'https://i.ibb.co/Vj7Y8kF/avatar3.png',
  },
];

export const CustomerReviews = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
                />
              </div>
              <p className="text-gray-600 italic mb-4">“{review.comment}”</p>
              <h4 className="text-lg font-semibold text-gray-800">{review.name}</h4>
              <p className="text-sm text-gray-500">{review.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

