export interface Ruta {
  id: number;
  nombre: string;
}

export function isRuta(obj: any): obj is Ruta {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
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



