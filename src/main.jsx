import './index.css'
import React from 'react';
import ReactDOM from 'react-dom/client';

import routes from '../Router/Router';
import { RouterProvider } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { BalanceProvider } from './context/BalanceContext';
import { ToastContainer } from 'react-toastify';
import { ProfileProvider } from './context/ProfileContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BalanceProvider>
        <ProfileProvider>
          <RouterProvider router={routes} />
          <ToastContainer position="top-right" autoClose={3000} />
        </ProfileProvider>
      </BalanceProvider>
    </AuthProvider>
  </React.StrictMode>
);


