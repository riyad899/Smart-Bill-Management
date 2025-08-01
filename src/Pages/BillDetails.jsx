import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useBalance } from '../context/BalanceContext';
import { toast } from 'react-toastify';

const billTypeIcons = {
  electricity: 'https://cdn-icons-png.flaticon.com/512/169/169367.png',
  water: 'https://cdn-icons-png.flaticon.com/512/728/728093.png',
  internet: 'https://cdn-icons-png.flaticon.com/512/2921/2921822.png',
  // Add more bill type icons as needed
};

export const BillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { balance, setBalance } = useBalance();
  const [bill, setBill] = useState(null);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    fetch('/Bills.json')
      .then((res) => res.json())
      .then((data) => {

        const found = data.find((item) => item.id === parseInt(id));

        setBill(found);
      })
      .catch((err) => console.error('Error fetching bill:', err));
  }, [id]);

  const handlePay = () => {
    if (!user) return;
    if (balance < bill.amount) {
      setError('Insufficient balance.');
      return;
    }
    setPaying(true);
    setTimeout(() => {
      const newBalance = balance - bill.amount;
      setBalance(newBalance);
      localStorage.setItem('balance', newBalance);
      // Mark bill as paid in localStorage
      const paidBills = JSON.parse(localStorage.getItem('paidBills') || '[]');
      if (!paidBills.includes(bill.id)) {
        paidBills.push(bill.id);
        localStorage.setItem('paidBills', JSON.stringify(paidBills));
      }
      setPaying(false);
      toast.success('Payment successful!');
      navigate('/bills');
    }, 1200);
  };

  if (!bill) return <div className="text-center py-20 text-red-500">Bill not found.</div>;

  return (
    <section className="min-h-screen py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg flex flex-col md:flex-row overflow-hidden">
        {/* Left Column */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
          <img
            src={bill.icon || 'https://via.placeholder.com/120'}
            alt={bill.organization}
            className="w-32 h-32 object-contain mb-8"
          />
          <img
            src={billTypeIcons[bill.bill_type] || 'https://via.placeholder.com/40'}
            alt={bill.bill_type}
            className="w-12 h-12 object-contain absolute bottom-6 right-6 md:right-12"
          />
        </div>
        {/* Right Column */}
        <div className="flex-1 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-4">{bill.organization}</h2>
          <p className="text-lg mb-2">Type: <span className="font-semibold capitalize">{bill.bill_type}</span></p>
          <p className="text-lg mb-2">Amount: <span className="font-bold text-blue-600">৳ {bill.amount}</span></p>
          <p className="text-lg mb-2">Due Date: <span className="font-semibold">{bill['due-date'] ? new Date(bill['due-date']).toLocaleDateString() : 'N/A'}</span></p>
          <button
            className="mt-8 px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 font-bold text-lg"
            onClick={handlePay}
            disabled={paying}
          >
            {paying ? 'Paying...' : 'Pay Bill'}
          </button>
          {error && <p className="text-red-500 mt-4">{error}</p>}
        </div>
      </div>
    </section>
  );
};


