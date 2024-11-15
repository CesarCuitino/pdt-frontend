import { create } from 'zustand';
import { DefaultOptionType } from 'antd/es/select';
import { AspectosFiscalizacionEnum, EstadoGestionEnum, GravedadEnum } from '@/modules/hallazgo/domain/Hallazgo';

export enum filterLabelsEnum {
  AllUsers = "Usuarios (todos)",
  AllGravedad = "Gravedad (todos)",
  AllAspectosFiscalizacion = "Aspecto fiscalización (todos)",
  AllEstadoGestion = "Estado (todos)",
}

export enum filterType {
  user = "user",
  gravedad = "gravedad",
  aspectoFiscalizacion = "aspectoFiscalizacion",
  estadoGestion = "estadoGestion",
  fechaLimite = "fechaLimite"
}

interface HallazgoFiltersState {
  filters: {
    user: string;
    gravedad: string;
    aspectoFiscalizacion: string;
    estadoGestion: string;
    fechaLimite: string | null;
  };
  optionsUsers: DefaultOptionType[];
  optionsGravedad: DefaultOptionType[];
  optionsAspectosFiscalizacion: DefaultOptionType[];
  optionsEstado: DefaultOptionType[];
  setFilter: (key: filterType, value: any) => void;
  setOptionsUsers: (options: DefaultOptionType[]) => void;
}

export const useHallazgoFiltersStore = create<HallazgoFiltersState>((set) => ({
  filters: {
    user: filterLabelsEnum.AllUsers,
    gravedad: filterLabelsEnum.AllGravedad,
    aspectoFiscalizacion: filterLabelsEnum.AllAspectosFiscalizacion,
    estadoGestion: filterLabelsEnum.AllEstadoGestion,
    fechaLimite: null,
  },
  optionsUsers: [{ value: filterLabelsEnum.AllUsers, label: filterLabelsEnum.AllUsers }],
  optionsGravedad: [
    { value: filterLabelsEnum.AllGravedad, label: filterLabelsEnum.AllGravedad },
    ...Object.values(GravedadEnum).map(gravedad => ({
      value: gravedad,
      label: gravedad
    }))
  ],
  optionsAspectosFiscalizacion: [
    { value: filterLabelsEnum.AllAspectosFiscalizacion, label: filterLabelsEnum.AllAspectosFiscalizacion },
    ...Object.values(AspectosFiscalizacionEnum).map(aspecto => ({
      value: aspecto,
      label: aspecto
    }))
  ],
  optionsEstado: [
    { value: filterLabelsEnum.AllEstadoGestion, label: filterLabelsEnum.AllEstadoGestion },
    ...Object.values(EstadoGestionEnum).map(estado => ({
      value: estado,
      label: estado
    }))
  ],
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  })),
  setOptionsUsers: (options) => set({ optionsUsers: options }),
}));