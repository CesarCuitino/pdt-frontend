export interface User {
  id: number;
  nombre:string;
  foto:string;
  apellido_paterno:string;
  apellido_materno:string;
  rut:string;
  cargo:string;
  roles: number[];
  email: string;
  active: boolean;
  password?: string;
  id_rutas: number[];
  id_hallazgos: number[];
  id_messages:number[];
  id_ruta_iniciada: number | null;
  id_hallazgo_gestion_iniciada: number | null;
  is_online: boolean;
}

export const UserEmptyState: User = {
  id: 0,
  nombre: "",
  foto: "",
  apellido_paterno: "",
  apellido_materno: "",
  rut: "",
  cargo: "",
  email: "",
  roles: [],
  active: false,
  id_rutas: [],
  id_hallazgos: [],
  id_messages:[],
  id_ruta_iniciada: null, 
  id_hallazgo_gestion_iniciada: null,
  is_online: false,
};

export enum ROLES {
  Terreno = 2001,
  Oficina = 1984,
  Admin = 5150,
}

export function isUser(obj: any): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
    typeof obj.nombre === 'string' &&
    typeof obj.foto === 'string' &&
    typeof obj.apellido_paterno === 'string' &&
    typeof obj.apellido_materno === 'string' &&
    typeof obj.rut === 'string' &&
    typeof obj.cargo === 'string' &&
    Array.isArray(obj.roles) &&
    obj.roles.every((role: any) => typeof role === 'number') &&
    typeof obj.email === 'string' &&
    typeof obj.active === 'boolean' &&
    Array.isArray(obj.id_rutas) &&
    obj.id_rutas.every((id: any) => typeof id === 'number') &&
    Array.isArray(obj.id_hallazgos) &&
    obj.id_hallazgos.every((id: any) => typeof id === 'number') &&
    (obj.id_ruta_iniciada === null || typeof obj.id_ruta_iniciada === 'number') &&
    (obj.id_hallazgo_gestion_iniciada === null || typeof obj.id_hallazgo_gestion_iniciada === 'number') &&
    typeof obj.is_online === 'boolean'
  );
}

export function validateUserArray(jsonData: any): boolean {
  if (!Array.isArray(jsonData)) {
    console.error('El JSON no es un array');
    return false;
  }

  for (let i = 0; i < jsonData.length; i++) {
    if (!isUser(jsonData[i])) {
      // Añadido: Indicar la propiedad con error
      const invalidProps = Object.keys(jsonData[i]).filter(key => !isUser({ ...jsonData[i], [key]: undefined }));
      console.error(`El objeto en la posición ${i} no cumple con la interfaz User esperada. Propiedades inválidas: ${invalidProps.join(', ')}`);
      return false;
    }
  }

  return true;
}