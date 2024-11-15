import { Ruta, validateRutaArray } from '../modules/ruta/domain/Ruta';

export function toRuta(data: any): Ruta {

        const ruta: Ruta = {
            id: data.id?.toString() || '',
            nombre: data.nombre?.toString() || ''
        };

        return ruta;
}

export function toRutas(data: any[]): Ruta[] {
    try {
        if (!validateRutaArray(data)) {
            return [];
        }

        return data
            .map(toRuta)
            .filter((ruta): ruta is Ruta => ruta !== null);
    } catch (error) {
        console.error('Error al adaptar el array de Rutas:', error);
        return [];
    }
}
