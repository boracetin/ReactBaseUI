import { RootState } from '@/stores/store';
import { Spin } from 'antd';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const auth = useSelector((state: RootState) => state.auth);

    if (auth.isLoading) {
        return <Spin />;
    }

    if (!auth.isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};
export default ProtectedRoute;
