import { Ruta, isRuta } from "@/modules/ruta/domain/Ruta";
import { Marker } from 'react-leaflet';

export interface Hallazgo {
  id: string;
  id_ficha:string;
  id_ruta: string;
  ruta: Ruta;
  id_responsable: string | null;
  macroubicacion: string;
  nombre: string;
  tipo_elemento: string;
  km_inicio: string;
  tipo_problema: string;
  aspecto_fiscalizacion: AspectosFiscalizacionEnum;
  descripcion_problema: string;
  fecha_deteccion: string;
  fecha_limite: string | null;
  fecha_solucion: string | null;
  estado_gestion: EstadoGestionEnum;
  gravedad: GravedadEnum;
  reportes: Reporte[];
  historial: Historial[];
  geolocation: Geolocation | null;
  marker: L.Marker<any> | null;
}

export enum AspectosFiscalizacionEnum {
    Estructuras = "Estructuras",
    Drenaje = "Drenaje",
    SeguridadVial = "Seguridad Vial",
    Servicios = "Servicios",
    Medioambiente = "Medioambiente",
    FajaVial = "Faja Vial",
    Pavimento = "Pavimento",
    Equipos = "Equipos",
    DrenajeSanitario = "Drenaje Sanitario",
    DrenajePluvial = "Drenaje Pluvial",
    DrenajeUrbano = "Drenaje Urbano",
    DrenajeAgricola = "Drenaje Agrícola"
}

export enum EstadoGestionEnum {
  Abierto = "Abierto",
  Iniciado = "Iniciado",
  Cerrado = "Cerrado",
  Rechazado = "Rechazado",
  Anulado = "Anulado",
}

export enum GravedadEnum {
  Baja = "Baja",
  Media = "Media",
  Alta = "Alta"
}

export type Geolocation = {
  latitude: number;
  longitude: number;
};

export type Reporte = {
  id: string;
  fecha: string;
  descripcion: string;
  media: 
    {
      type: string;
      url: string;
    }[];
};

export type Historial = {
  id: string;
  fecha: string;
  descripcion: string;
};

// Validaciones

function isValidEnum<T extends Record<string, unknown>>(value: any, enumObject: T): boolean {
  return Object.values(enumObject).includes(value);
}

function isGeolocation(obj: any): obj is Geolocation {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.latitude === 'number' &&
    typeof obj.longitude === 'number'
  );
}

function isReporte(obj: any): obj is Reporte {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.fecha === 'string' &&
    typeof obj.descripcion === 'string' &&
    Array.isArray(obj.media) &&
    obj.media.every((m: any) => typeof m.type === 'string' && typeof m.url === 'string')
  );
}

function isHistorial(obj: any): obj is Historial {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.fecha === 'string' &&
    typeof obj.descripcion === 'string'
  );
}

export function isHallazgo(obj: any): { isValid: boolean; errorMessage?: string } {
  if (typeof obj !== 'object' || obj === null) {
    return { isValid: false, errorMessage: "El objeto no es válido" };
  }

  const checks: [keyof Hallazgo, string, (value: any) => boolean][] = [
    ['id', 'string', (v) => typeof v === 'string'],
    ['id_ruta', 'string', (v) => typeof v === 'string'],
    ['id_ficha', 'string', (v) => typeof v === 'string'],
    ['ruta', 'Ruta', isRuta],
    ['id_responsable', 'string | null', (v) => typeof v === 'string' || v === null],
    ['macroubicacion', 'string', (v) => typeof v === 'string'],
    ['nombre', 'string', (v) => typeof v === 'string'],
    ['tipo_elemento', 'string', (v) => typeof v === 'string'],
    ['km_inicio', 'string', (v) => typeof v === 'string'],
    ['tipo_problema', 'string', (v) => typeof v === 'string'],
    ['aspecto_fiscalizacion', 'AspectosFiscalizacionEnum', (v) => isValidEnum(v, AspectosFiscalizacionEnum)],
    ['descripcion_problema', 'string', (v) => typeof v === 'string'],
    ['fecha_deteccion', 'string', (v) => typeof v === 'string'],
    ['fecha_limite', 'string | null', (v) => typeof v === 'string' || v === null],
    ['fecha_solucion', 'string | null', (v) => typeof v === 'string' || v === null],
    ['estado_gestion', 'EstadoGestionEnum', (v) => isValidEnum(v, EstadoGestionEnum)],
    ['gravedad', 'GravedadEnum', (v) => isValidEnum(v, GravedadEnum)],
    ['reportes', 'Reporte[]', (v) => Array.isArray(v) && v.every(isReporte)],
    ['historial', 'Historial[]', (v) => Array.isArray(v) && v.every(isHistorial)],
    ['geolocation', 'Geolocation', isGeolocation],
    ['marker', 'L.Marker', (v) => v === null || v instanceof Marker],
  ];

  for (const [key, type, check] of checks) {
    if (!(key in obj)) {
      return { isValid: false, errorMessage: `Falta la propiedad '${key}' en el objeto Hallazgo` };
    }
    if (!check(obj[key])) {
      return { isValid: false, errorMessage: `La propiedad '${key}' debe ser de tipo ${type}` };
    }
  }

  return { isValid: true };
}

export function validateHallazgoArray(jsonData: any): boolean {
  if (!Array.isArray(jsonData)) {
    console.error('El JSON no es un array');
    return false;
  }

  for (let i = 0; i < jsonData.length; i++) {
    const result = isHallazgo(jsonData[i]);
    if (!result.isValid) {
      console.error(`Error en el objeto Hallazgo en el índice ${i}: ${result.errorMessage}`);
      return false;
    }
  }

  return true;
}