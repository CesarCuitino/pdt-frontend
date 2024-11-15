import { User, UserEmptyState, isUser } from "@/modules/user/domain/User";

export const toUser = (apiUser: any): User => {
  if (!apiUser) return UserEmptyState;

  const user = {
    id: apiUser.id || "",
    nombre: apiUser.nombre || "",
    foto: apiUser.foto || null,
    apellido_paterno: apiUser.apellido_paterno || "",
    apellido_materno: apiUser.apellido_materno || "",
    rut: apiUser.rut || "",
    cargo: apiUser.cargo || "",
    roles: Array.isArray(apiUser.roles) ? apiUser.roles : [],
    email: apiUser.email || "",
    active: Boolean(apiUser.active),
    id_rutas: Array.isArray(apiUser.id_rutas) ? apiUser.id_rutas : [],
    id_hallazgos: Array.isArray(apiUser.id_hallazgos) ? apiUser.id_hallazgos : [],
    id_messages: Array.isArray(apiUser.id_messages) ? apiUser.id_messages : [],
    id_ruta_iniciada: apiUser.id_ruta_iniciada || null,
    id_hallazgo_gestion_iniciada: apiUser.id_hallazgo_gestion_iniciada || null,
    is_online: Boolean(apiUser.is_online),
    geolocation: apiUser.geolocation ? {
      latitude: Number(apiUser.geolocation.latitude),
      longitude: Number(apiUser.geolocation.longitude)
    } : null
  };

  if (!isUser(user, true)) {
    throw new Error('Datos de usuario inválidos recibidos de la API');
  }

  return user;
};

export const toApiUser = (user: User): any => {
  return {
    id: user.id,
    nombre: user.nombre,
    foto: user.foto,
    apellido_paterno: user.apellido_paterno,
    apellido_materno: user.apellido_materno,
    rut: user.rut,
    cargo: user.cargo,
    roles: user.roles,
    email: user.email,
    active: user.active,
    id_rutas: user.id_rutas,
    id_hallazgos: user.id_hallazgos,
    id_messages: user.id_messages,
    id_ruta_iniciada: user.id_ruta_iniciada,
    id_hallazgo_gestion_iniciada: user.id_hallazgo_gestion_iniciada,
    is_online: user.is_online,
    geolocation: user.geolocation
  };
};
