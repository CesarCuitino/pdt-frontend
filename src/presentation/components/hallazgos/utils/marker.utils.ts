import { Icon } from 'leaflet';
import markerIconDefault from '@/assets/marker-default.png';
import markerIconDraggable from '@/assets/marker-draggable.png';
import markerIconIniciado from '@/assets/marker-iniciado.png';
import markerIconCerrado from '@/assets/marker-cerrado.png';
import { EstadoGestionEnum } from '@/modules/hallazgo/domain/Hallazgo';

export const getMarkerIcon = (estadoGestion: EstadoGestionEnum, isDragging: boolean = false) => {
  const iconUrl = isDragging 
    ? markerIconDraggable 
    : estadoGestion === EstadoGestionEnum.Iniciado 
      ? markerIconIniciado 
      : estadoGestion === EstadoGestionEnum.Cerrado
        ? markerIconCerrado
        : markerIconDefault;

  return new Icon({
    iconUrl,
    iconSize: [30, 30],
  });
};