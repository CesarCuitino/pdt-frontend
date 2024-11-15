export interface RutaRecord {
    id:string;
    user_id:string;
    ruta_id:string;
    fecha_limite:string;
    fecha_inicio:string | null;
    fecha_asignacion:string;
    fecha_fin:string | null;
    ruta_status:RutaStatusEnum;
}

export enum RutaStatusEnum {
    Asignada = "Asignada",
    EnGestion = "En gestión",
    Terminada = "Terminada"
}

export function isRutaRecord(obj: any): obj is RutaRecord {
    return (
        typeof obj === 'object' &&
        obj !== null &&
        typeof obj.id === 'string' &&
        typeof obj.user_id === 'string' &&
        typeof obj.ruta_id === 'string' &&
        typeof obj.fecha_limite === 'string' &&
        (obj.fecha_inicio === null || typeof obj.fecha_inicio === 'string') &&
        typeof obj.fecha_asignacion === 'string' &&
        (obj.fecha_fin === null || typeof obj.fecha_fin === 'string') &&
        typeof obj.ruta_status === 'string'
    );
}

export function validateRutaRecordArray(jsonData: any): boolean {
    if (!Array.isArray(jsonData)) {
        console.error('El JSON no es un array');
        return false;
    }

    for (let i = 0; i < jsonData.length; i++) {
        if (!isRutaRecord(jsonData[i])) {
            console.error(`El objeto enviado por el servidor no cumple con la interfaz RutaRecord esperada`);
            return false;
        }
    }

    return true;
}
