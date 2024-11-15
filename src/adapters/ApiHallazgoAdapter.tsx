import { Hallazgo, isHallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { toRuta } from "@/adapters/ApiRutaAdapter";

export const toHallazgo = (apiHallazgo: any): Hallazgo => {
  if (!apiHallazgo) throw new Error('No se recibieron datos del hallazgo');

  const hallazgo: Hallazgo = {
    id: apiHallazgo.id || "",
    id_ficha: apiHallazgo.id_ficha || "",
    id_ruta: apiHallazgo.id_ruta || "",
    ruta: toRuta(apiHallazgo.ruta),
    id_responsable: apiHallazgo.id_responsable || null,
    macroubicacion: apiHallazgo.macroubicacion || "",
    nombre: apiHallazgo.nombre || "",
    tipo_elemento: apiHallazgo.tipo_elemento || "",
    km_inicio: apiHallazgo.km_inicio || "",
    tipo_problema: apiHallazgo.tipo_problema || "",
    aspecto_fiscalizacion: apiHallazgo.aspecto_fiscalizacion || "",
    descripcion_problema: apiHallazgo.descripcion_problema || "",
    fecha_deteccion: apiHallazgo.fecha_deteccion || "",
    fecha_limite: apiHallazgo.fecha_limite || null,
    fecha_solucion: apiHallazgo.fecha_solucion || null,
    estado_gestion: apiHallazgo.estado_gestion || "",
    gravedad: apiHallazgo.gravedad || "",
    reportes: Array.isArray(apiHallazgo.reportes) ? apiHallazgo.reportes.map((reporte: any) => ({
      id: reporte.id || "",
      fecha: reporte.fecha || "",
      descripcion: reporte.descripcion || "",
      media: Array.isArray(reporte.media) ? reporte.media.map((m: any) => ({
        type: m.type || "",
        url: m.url || ""
      })) : []
    })) : [],
    historial: Array.isArray(apiHallazgo.historial) ? apiHallazgo.historial.map((hist: any) => ({
      id: hist.id || "",
      fecha: hist.fecha || "",
      descripcion: hist.descripcion || ""
    })) : [],
    geolocation: apiHallazgo.geolocation ? {
      latitude: Number(apiHallazgo.geolocation.latitude),
      longitude: Number(apiHallazgo.geolocation.longitude)
    } : null,
    marker: null
  };

  const validationResult = isHallazgo(hallazgo);
  if (!validationResult.isValid) {
    throw new Error(`Datos de hallazgo inválidos: ${validationResult.errorMessage}`);
  }

  return hallazgo;
};

export const toApiHallazgo = (hallazgo: Hallazgo): any => {
  return {
    id: hallazgo.id,
    id_ficha: hallazgo.id_ficha,
    id_ruta: hallazgo.id_ruta,
    ruta: hallazgo.ruta,
    id_responsable: hallazgo.id_responsable,
    macroubicacion: hallazgo.macroubicacion,
    nombre: hallazgo.nombre,
    tipo_elemento: hallazgo.tipo_elemento,
    km_inicio: hallazgo.km_inicio,
    tipo_problema: hallazgo.tipo_problema,
    aspecto_fiscalizacion: hallazgo.aspecto_fiscalizacion,
    descripcion_problema: hallazgo.descripcion_problema,
    fecha_deteccion: hallazgo.fecha_deteccion,
    fecha_limite: hallazgo.fecha_limite,
    fecha_solucion: hallazgo.fecha_solucion,
    estado_gestion: hallazgo.estado_gestion,
    gravedad: hallazgo.gravedad,
    reportes: hallazgo.reportes,
    historial: hallazgo.historial,
    geolocation: hallazgo.geolocation
  };
};
