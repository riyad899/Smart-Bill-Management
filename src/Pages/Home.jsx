import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaBolt, FaTint, FaBuilding, FaWifi } from 'react-icons/fa';

import ExtraFeatures from './HomePageComponents/ExtraFeatures';
import { CustomerReviews } from './HomePageComponents/CustomerReviews';
import { AboutSection } from './HomePageComponents/AboutSection';

const billOrgs = [
  { name: 'DESCO', icon: <FaBolt size={40} />, bg: 'bg-yellow-200' },
  { name: 'WASA', icon: <FaTint size={40} />, bg: 'bg-blue-200' },
  { name: 'NESCO', icon: <FaBuilding size={40} />, bg: 'bg-green-200' },
  { name: 'BTCL', icon: <FaWifi size={40} />, bg: 'bg-red-200' },
];

export const Home = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* ✅ Swiper Carousel with 3 Images */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="w-full h-[600px]"
      >
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1550565118-3a14e8d0386f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Finance Slide"
              className="w-full h-full object-cover rounded-4xl"
            />
            <div className="absolute inset-0 flex items-center justify-start pl-16 h-full">
              <div className=" p-10 rounded-xl text-white max-w-xl">
                <h1 className="text-5xl font-extrabold mb-4 animate-slide-right">Pay Bills Effortlessly</h1>
                <p className="text-2xl font-medium animate-slide-up">Manage and pay all your utility bills from one secure platform — electricity, water, gas, and more.</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Banking Slide"
              className="w-full h-full object-cover rounded-4xl"
            />
            <div className="absolute inset-0 flex items-center justify-start pl-16 h-full">
              <div className=" p-10 rounded-xl text-white max-w-xl">
                <h1 className="text-5xl font-extrabold mb-4 animate-slide-right">Fast. Secure. Reliable.</h1>
                <p className="text-2xl font-medium animate-slide-up">Experience seamless bill payments and instant confirmations with our trusted system.</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1556742111-a301076d9d18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Bill Pay Slide"
              className="w-full h-full object-cover rounded-4xl"
            />
            <div className="absolute inset-0 flex items-center justify-start pl-16 h-full">
              <div className=" p-10 rounded-xl text-white max-w-xl">
                <h1 className="text-5xl font-extrabold mb-4 animate-slide-right">All Your Bills in One Place</h1>
                <p className="text-2xl font-medium animate-slide-up">Track, manage, and pay — stay on top of your finances without any hassle.</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* ✅ Supported Organizations Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-6">Pay Bills To</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {billOrgs.map((org, index) => (
              <div
                key={index}
                className={`rounded-lg shadow-md p-6 flex flex-col items-center justify-center ${org.bg}`}
              >
                {org.icon}
                <p className="mt-4 text-lg font-semibold animate-slide-down">{org.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Extra Informational Sections */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid gap-8 md:grid-cols-2">
          <div className="bg-white p-6 rounded-xl shadow-md animate-slide-left">
            <h3 className="text-xl font-bold mb-2">Secure Payment Gateway</h3>
            <p>All your payments are encrypted and processed securely through verified payment gateways.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md animate-slide-right">
            <h3 className="text-xl font-bold mb-2">Bill History Tracking</h3>
            <p>Track and download your transaction and bill payment history anytime, anywhere.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md animate-slide-up">
            <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
            <p>Our customer care is available all day to assist you with your billing and payments.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md animate-slide-down">
            <h3 className="text-xl font-bold mb-2">Trusted by Millions</h3>
            <p>We partner with major organizations and serve thousands of users every day.</p>
          </div>
        </div>
      </section>


      {/* ✅ Four Large Feature Sections */}
      <ExtraFeatures />
      {/* ✅ About Section */}
      <CustomerReviews/>
 <AboutSection></AboutSection>
    </div>
  );
};
