export interface Message {
  id: number;
  title: string;
  content: string;
  fecha: string;
  tag: Tag;
  hallazgo_id: number | null;
}

export type Tag = "Asignación" | "Notificación" | "Gravedad" | "Estado" | "Fechas";

export function isMessage(obj: any): { isValid: boolean; errorMessage?: string } {
  if (typeof obj !== 'object' || obj === null) {
    return { isValid: false, errorMessage: "El objeto no es válido" };
  }

  const checks: [keyof Message, string, (value: any) => boolean][] = [
    ['id', 'number', (v) => typeof v === 'number'],
    ['title', 'string', (v) => typeof v === 'string'],
    ['content', 'string', (v) => typeof v === 'string'],
    ['fecha', 'string', (v) => typeof v === 'string'],
    ['tag', 'Tag', (v) => typeof v === 'string' && ['Asignación', 'Notificación', 'Gravedad', 'Estado', 'Fechas'].includes(v)],
    ['hallazgo_id', 'number | null', (v) => typeof v === 'number' || v === null],
  ];

  for (const [key, type, check] of checks) {
    if (!(key in obj)) {
      return { isValid: false, errorMessage: `Falta la propiedad '${key}' en el objeto Message` };
    }
    if (!check(obj[key])) {
      return { isValid: false, errorMessage: `La propiedad '${key}' debe ser de tipo ${type}` };
    }
  }

  return { isValid: true };
}

export function validateMessageArray(jsonData: any): boolean {
  if (!Array.isArray(jsonData)) {
    console.error('El JSON no es un array');
    return false;
  }

  for (let i = 0; i < jsonData.length; i++) {
    const result = isMessage(jsonData[i]);
    if (!result.isValid) {
      console.error(`Error en el objeto Message en el índice ${i}: ${result.errorMessage}`);
      return false;
    }
  }

  return true;
}
