import { Navigate, Outlet } from 'react-router-dom';
import { useAppSeletor } from '../Hooks/utils/redux';

const AdminProtected = () => {
    const { token, role } = useAppSeletor((state) => state.auth);
    return (
        token  && role === "admin" ? <Outlet /> : <Navigate to="/login" />
    )
}

export default AdminProtected