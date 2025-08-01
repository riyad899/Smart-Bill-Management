import React from "react";

const features = [
  {
    title: "Instant Transactions",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=800",
    desc: "Pay your bills instantly and get real-time transaction updates. No waiting, no hassle.",
    info: "See your transaction history in your profile.",
    color: "text-blue-600"
  },
  {
    title: "Bill Reminders",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=800",
    desc: "Never miss a payment! Get timely reminders for all your upcoming bills and due dates.",
    info: "Set reminders in your account settings.",
    color: "text-green-600"
  },
  {
    title: "Spending Analytics",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800",
    desc: "Visualize your spending patterns and manage your finances better with detailed analytics.",
    info: "Access analytics from your dashboard.",
    color: "text-purple-600"
  },
  {
    title: "Comprehensive Information",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=800",
    desc: "Get all the information you need about your bills, organizations, and payment options in one place.",
    info: "Find FAQs and guides in the help section.",
    color: "text-orange-600"
  }
];

const Features = () => (
  <section className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-4 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
      {features.map((f, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center">
          <img src={f.img} alt={f.title} className="w-full h-48 object-cover" />
          <div className="p-8 w-full">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">{f.title}</h3>
            <p className="text-gray-700 mb-2">{f.desc}</p>
            <p className={f.color + " font-semibold"}>{f.info}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
