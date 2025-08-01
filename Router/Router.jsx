import UpdateProfile from '../src/Pages/UpdateProfile';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import { Home } from '../src/Pages/Home';
import Login from '../src/Pages/Auth/Login';
import Register from '../src/Pages/Auth/Register';

import Profile from '../src/Pages/Profile';
import ProtectedRoute from '../src/components/ProtectedRoute';
import { Bills } from '../src/Pages/Bills';
import { BillDetails } from '../src/Pages/BillDetails';

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/login',
                element: <Login />
            },
            {
                path: '/register',
                element: <Register />
            },
            {
                path: '/bills',
                element: (
                  <ProtectedRoute>
                    <Bills />
                  </ProtectedRoute>
                )
            },
            {
                path: '/bills/:id',
                element: (
                  <ProtectedRoute>
                    <BillDetails />
                  </ProtectedRoute>
                )
            },
            {
                path: '/profile',
                element: (
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                )
            },
            {
                path: '/update-profile',
                element: (
                  <ProtectedRoute>
                    <UpdateProfile />
                  </ProtectedRoute>
                )
            }
        ],
    },
]);

export default routes;
