export interface Ruta {
  id: string;
  nombre: string;
}

export enum RutaStatusEnum {
    Asignada = "Asignada",
    EnGestion = "En gestión",
    Terminada = "Terminada"
}

export function isRuta(obj: any): obj is Ruta {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.nombre === 'string'
  );
}
export function validateRutaArray(jsonData: any): boolean {
  if (!Array.isArray(jsonData)) {
    console.error('El JSON no es un array');
    return false;
  }

  for (let i = 0; i < jsonData.length; i++) {
    if (!isRuta(jsonData[i])) {
      console.error(`El objeto enviado por el servidor no cumple con la interfaz Ruta esperada`);
      return false;
    }
  }

  return true;
}



