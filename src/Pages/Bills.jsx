import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';


export const Bills = () => {
  const [bills, setBills] = useState([]);
  const [selectedType, setSelectedType] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const loadBills = async () => {
      try {
        const response = await fetch('/Bills.json');
        const data = await response.json();
        setBills(data);
      } catch (error) {
        console.error('Error fetching bills:', error);
      }
    };
    loadBills();
  }, []);

  // Get unique bill types for dropdown
  const billTypes = ['all', ...Array.from(new Set(bills.map(b => b.bill_type)))];

  // Filter bills by selected type
  const filteredBills = selectedType === 'all' ? bills : bills.filter(b => b.bill_type === selectedType);

  return (
    <section className="min-h-screen py-10 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Your Pending Bills</h2>

        {/* Dropdown for bill type filter */}
        <div className="mb-8 flex justify-center">
          <select
            className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
          >
            {billTypes.map(type => (
              <option key={type} value={type}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {filteredBills.length === 0 ? (
          <p className="text-center text-red-500 font-semibold">
            No unpaid bills found. All bills are paid or removed.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredBills.map((bill) => (
              <div
                key={bill.id}
                className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row items-center justify-between"
              >
                {/* Left */}
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  <img
                    src={bill.icon || 'https://via.placeholder.com/56'}
                    alt={bill.bill_type}
                    className="w-14 h-14 object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-semibold capitalize">
                      {bill.bill_type} - {bill.organization}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Due: {bill['due-date'] ? new Date(bill['due-date']).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="text-right space-y-2">
                  <p className="text-xl font-bold text-blue-600">৳ {bill.amount}</p>

                  <div className="flex gap-2 justify-end">
                    {(() => {
                      const paidBills = JSON.parse(localStorage.getItem('paidBills') || '[]');
                      const isPaid = paidBills.includes(bill.id);
                      return (
                        <button
                          onClick={() => !isPaid && navigate(`/bills/${bill.id}`)}
                          className={`px-4 py-2 text-sm rounded ${isPaid ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                          disabled={isPaid}
                        >
                          {isPaid ? 'Paid' : 'Pay'}
                        </button>
                      );
                    })()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

