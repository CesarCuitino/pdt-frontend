export interface Hallazgo {
  id: number;
  nombre: string;
  aspecto_fiscalizacion: string;
  estado_gestion: string[];
  descripcion_problema: string;
  detalle: {
    tipo_elemento: string;
    tipo_problema: string;
    id_ficha: number;
    id_elemento: number;
    fecha_deteccion: string;
    ruta_concesionada: string;
  };
  usuarioId: number; // Un Hallazgo tiene asignado 1 usuario terreno responsable
  reportes: Reporte[]; // Un Hallazgo puede tener varios reportes.
  historial: Historial[];
  tipo: number;
  gravedad: string;
  ubicacion: {
    lat: number;
    lng: number;
  };
  fecha_solucion: string;
}

export type Reporte = {
  id: number;
  fecha: string;
  descripcion: string;
  media: [
    {
      type: string;
      url: string;
    },
  ];
};

export type Historial = {
  id: number;
  fecha: string;
  descripcion: string;
};
