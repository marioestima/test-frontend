import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/auth/pages/Register';
import Login from './pages/auth/pages/Login';
import Products from './pages/product/pages/ProductPage';
import { DashboardAdmin } from './pages/dashboard/pages/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Routes>
          <Route path="/criar-conta" element={<Register />} />
          <Route path="/entrar" element={<Login />} />

          <Route element={<ProtectedRoute allowedRoles={['admin']} redirectTo="/entrar" />}>
          
            <Route path="/administrador" element={<DashboardAdmin />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['client', 'admin']} redirectTo="/entrar" />}>
            <Route path="/produtos" element={<Products />} />
          </Route>

          <Route path="*" element={<Navigate to="/entrar" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter >
  );
}