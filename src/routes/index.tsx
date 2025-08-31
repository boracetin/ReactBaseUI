import { RouteObject } from 'react-router-dom';
import AppLayout from '@/layouts/AppLayout';
import ProtectedRoute from './ProtectedRoute';
import Login from '@/features/login/layout/Login';

const routes: RouteObject[] = [
    {
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        children: [],
    },
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '*', // layout dışı tüm yanlış yollar (örn: /loginnn)
        element: <Login />,
    },
];

export default routes;
