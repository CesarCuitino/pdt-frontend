export interface User {
  id: string;
  nombre:string;
  foto:string | null;
  apellido_paterno:string;
  apellido_materno:string;
  rut:string;
  cargo:string;
  roles: number[];
  email: string;
  active: boolean;
  password?: string;
  id_rutas: string[];
  id_hallazgos: string[];
  id_messages:string[];
  id_ruta_iniciada: string | null;
  id_hallazgo_gestion_iniciada: string | null;
  is_online: boolean;
  geolocation?: Geolocation | null;
}

export type Geolocation = {
  latitude: number;
  longitude: number;
};

export const UserEmptyState: User = {
  id: "",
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
  geolocation: null,
};

export enum ROLES {
  Terreno = 2001,
  Oficina = 1984,
  Admin = 5150,
}

export function isUser(obj: any, showErrors: boolean = false): obj is User {
  console.log("isUser", obj);
  const errors: string[] = [];

  // Verificaciones básicas
  if (typeof obj !== 'object' || obj === null) {
    if (showErrors) console.error('El objeto no es válido o es null');
    return false;
  }

  // Definir las validaciones con sus mensajes de error
  const validations: [keyof User, string, (value: any) => boolean][] = [
    ['id', 'string', (v) => typeof v === 'string'],
    ['nombre', 'string', (v) => typeof v === 'string'],
    ['foto', 'string o null', (v) => typeof v === 'string' || v === null],
    ['apellido_paterno', 'string', (v) => typeof v === 'string'],
    ['apellido_materno', 'string', (v) => typeof v === 'string'],
    ['rut', 'string', (v) => typeof v === 'string'],
    ['cargo', 'string', (v) => typeof v === 'string'],
    ['email', 'string', (v) => typeof v === 'string'],
    ['active', 'boolean', (v) => typeof v === 'boolean'],
    ['is_online', 'boolean', (v) => typeof v === 'boolean'],
    ['roles', 'array de números', (v) => Array.isArray(v) && v.every(role => typeof role === 'number')],
    ['id_rutas', 'array de strings', (v) => Array.isArray(v) && v.every(id => typeof id === 'string')],
    ['id_hallazgos', 'array de strings', (v) => Array.isArray(v) && v.every(id => typeof id === 'string')],
    ['id_messages', 'array de strings', (v) => Array.isArray(v) && v.every(id => typeof id === 'string')],
    ['id_ruta_iniciada', 'string o null', (v) => v === null || typeof v === 'string'],
    ['id_hallazgo_gestion_iniciada', 'string o null', (v) => v === null || typeof v === 'string']
  ];

  // Ejecutar todas las validaciones
  for (const [field, type, validator] of validations) {
    if (!validator(obj[field])) {
      errors.push(`El campo '${field}' debe ser de tipo ${type}`);
    }
  }

  // Si hay errores y showErrors es true, mostrarlos en consola
  if (showErrors || errors.length > 0) {
    console.error('Errores de validación encontrados:');
    errors.forEach(error => console.error(`- ${error}`));
  }

  //console.log("errors", errors);

  return errors.length === 0;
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