import React from "react";
import Features from "./Features";

const extraFeatures = [
  {
    title: "Mobile Payments",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800",
    desc: "Pay bills on the go with our mobile-friendly platform. Fast, easy, and secure from any device.",
    info: "Download our app for iOS and Android.",
    color: "text-pink-600"
  },
  {
    title: "Multi-Account Support",
    img: "https://images.unsplash.com/photo-1464983953574-0892a716854b?q=80&w=800",
    desc: "Manage multiple accounts and pay bills for your family or business from one dashboard.",
    info: "Switch accounts easily in your profile.",
    color: "text-indigo-600"
  },
  {
    title: "Rewards & Cashback",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800",
    desc: "Earn rewards and cashback on every bill payment. Save more with every transaction.",
    info: "Check your rewards in the wallet section.",
    color: "text-yellow-600"
  },
  {
    title: "Bill Splitting",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800",
    desc: "Split bills with friends or roommates and track who paid what. No more confusion!",
    info: "Use bill splitting in the payment options.",
    color: "text-teal-600"
  }
];

const ExtraFeatures = () => (
  <section className="py-16 bg-white">
    <div className="max-w-6xl mx-auto px-4 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
      {extraFeatures.map((f, i) => (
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
    {/* Include Features component below */}
    <Features />
  </section>
);

export default ExtraFeatures;
