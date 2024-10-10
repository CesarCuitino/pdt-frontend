import { format, parseISO, isValid } from 'date-fns';

export function formatDate(dateString: string | null | undefined): string {
    try {
        // Verificar si dateString es nulo, indefinido o una cadena vacía
        if (!dateString) return '';

        // Intentar parsear la fecha
        const date = parseISO(dateString);

        // Verificar si la fecha es válida
        if (!isValid(date)) {
            throw new Error('Fecha inválida');
        }

        // Formatear la fecha
        return format(date, 'dd-MM-yyyy HH:mm') + ' hrs';
    } catch (error) {
        console.error('Error al formatear la fecha:', error);
        return 'Fecha inválida';
    }
}