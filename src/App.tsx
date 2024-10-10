// App.tsx
/**
 * Representa el componente principal de la aplicación.
 * Maneja el enrutamiento y la renderización de los componentes de la aplicación en función de las rutas definidas.
 * Las rutas se dividen en públicas y privadas, con un layout específico para cada tipo de ruta.
 * Las rutas privadas requieren autenticación y autorización basada en roles.
 * @module App
 */
import { Routes, Route } from "react-router-dom";
import Login from "@/presentation/pages/login/Login";
import NotFound from "@/presentation/pages/not-found/NotFound";
import Unauthorized from "@/presentation/pages/unauthorized/Unauthorized";
import PublicLayout from "@/presentation/components/PublicLayout";
import PrivateLayout from "@/presentation/components/PrivateLayout";
import RequireAuth from "@/presentation/components/RequireAuth";
//import RoleBasedComponent from "@/presentation/components/RoleBasedComponent";
import { ROLES } from "@/modules/user/domain/User";
import RecuperarPassword from "@/presentation/pages/recuperar-password/RecuperarPassword";
import Home from "@/presentation/pages/home/Home";

export default function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route element={<PublicLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="recuperar-password" element={<RecuperarPassword />} />
        <Route path="unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Rutas privadas */}
      <Route
        element={
          <RequireAuth
            allowedRoles={[ROLES.Admin, ROLES.Terreno, ROLES.Oficina]}
          />
        }
      >
        <Route element={<PrivateLayout />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Route>
    </Routes>
  );
}
