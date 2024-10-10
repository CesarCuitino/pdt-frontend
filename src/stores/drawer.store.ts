import { create } from 'zustand';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import { Message } from '@/modules/messages/domain/Message';
import { User } from '@/modules/user/domain/User';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';

export enum SearchBarText {
  Hallazgo = "Buscar Hallazgos...",
  Ruta = "Buscar Rutas...",
  RutaRecord = "Buscar Rutas Record...",
  Mensaje = "Buscar Mensajes...",
  Usuario = "Buscar Usuarios..."
}

type SearchBarState = {
  searchBarState: {
    text: SearchBarText;
    toggleFn: () => void;
  };
  updateSearchBarState: (updates: Partial<SearchBarState['searchBarState']>) => void;
}

export enum ComponentTypeEnum {
  Hallazgo = "Hallazgo",
  Ruta = "Ruta",
  RutaRecord = "RutaRecord",
  Mensaje = "Mensaje",
  Usuario = "Usuario",
  Estadisticas = "Estadisticas",
  Empty = 0
}

export type currentBottomHallazgoType = {
  hallazgo: Hallazgo | null;
  isOpen: boolean;
  zIndex: number;
}

export type currentBottomRutaType = {
  ruta: Ruta | null;
  isOpen: boolean;
  zIndex: number;
}

export type currentBottomRutaRecordType = {
  rutaRecord: RutaRecord | null;
  isOpen: boolean;
  zIndex: number;
}

export type currentBottomMessageType = {
  message: Message | null;
  isOpen: boolean;
  zIndex: number;
}

export type currentBottomUserType = {
  user: User | null;
  isOpen: boolean;
  zIndex: number;
}

export type currentBottomStatisticType = {
  statistic: any;
  isOpen: boolean;
  zIndex: number;
}

interface DrawerState {
  openContentDrawer: boolean;
  openMarkersDrawer: boolean;
  openMessagesDrawer: boolean;
  openRutasDrawer: boolean;
  openRutaRecordsDrawer: boolean;
  openUsersDrawer: boolean;
  openStatisticsDrawer: boolean;
  showButttonFilter: boolean;
  searchBarState: { text: SearchBarText, toggleFn: () => void };
  currentBottomHallazgo: currentBottomHallazgoType;
  currentBottomRuta: currentBottomRutaType;
  currentBottomRutaRecord: currentBottomRutaRecordType;
  currentBottomMessage: currentBottomMessageType;
  currentBottomUser: currentBottomUserType;
  currentBottomStatistic: currentBottomStatisticType;
}

interface DrawerAction {
  setOpenMarkersDrawer: (open: boolean) => void;
  setOpenMessagesDrawer: (open: boolean) => void;
  setOpenRutasDrawer: (open: boolean) => void;
  setOpenRutaRecordsDrawer: (open: boolean) => void;
  setOpenUsersDrawer: (open: boolean) => void;
  setOpenStatisticsDrawer: (open: boolean) => void;
  toggleMarkersDrawer: () => void;
  toggleMessagesDrawer: () => void;
  toggleRutasDrawer: () => void;
  toggleRutaRecordsDrawer: () => void;
  toggleUsersDrawer: () => void;
  toggleStatisticsDrawer: () => void;
  toggleContentDrawer: () => void;
  toggleFilter: () => void;
  setSearchBarState: (updates: Partial<SearchBarState['searchBarState']>) => void;
  setCurrentBottomHallazgo: (params: currentBottomHallazgoType) => void;
  setCurrentBottomRuta: (params: currentBottomRutaType) => void;
  setCurrentBottomRutaRecord: (params: currentBottomRutaRecordType) => void;
  setCurrentBottomMessage: (params: currentBottomMessageType) => void;
  setCurrentBottomUser: (params: currentBottomUserType) => void;
  setCurrentBottomStatistic: (params: currentBottomStatisticType) => void;
  resetDrawers: () => void;
}

export const useDrawerStore = create<DrawerState & DrawerAction>((set) => ({

  openMarkersDrawer: false,
  openContentDrawer: false,
  openMessagesDrawer: false,
  openRutasDrawer: false,
  openRutaRecordsDrawer: false,
  openUsersDrawer: false,
  openStatisticsDrawer: false,

  showButttonFilter: true,
  searchBarState: { text: SearchBarText.Hallazgo, toggleFn: () => set(state => ({ ...state, openMarkersDrawer: !state.openMarkersDrawer })) },
  
  currentBottomHallazgo: {hallazgo: null, isOpen: false, zIndex: 1000},
  currentBottomRuta: {ruta: null, isOpen: false, zIndex: 1000},
  currentBottomRutaRecord: {rutaRecord: null, isOpen: false, zIndex: 1000},
  currentBottomMessage: {message: null, isOpen: false, zIndex: 1000},
  currentBottomUser: {user: null, isOpen: false, zIndex: 1000},
  currentBottomStatistic: {statistic: null, isOpen: false, zIndex: 1000},

  setOpenMarkersDrawer: (open: boolean) => set({ openMarkersDrawer: open }),
  setOpenMessagesDrawer: (open: boolean) => set({ openMessagesDrawer: open }),
  setOpenRutasDrawer: (open: boolean) => set({ openRutasDrawer: open }),
  setOpenRutaRecordsDrawer: (open: boolean) => set({ openRutaRecordsDrawer: open }),
  setOpenUsersDrawer: (open: boolean) => set({ openUsersDrawer: open }),
  setOpenStatisticsDrawer: (open: boolean) => set({ openStatisticsDrawer: open }),

  toggleMarkersDrawer: () => set((state) => {
    const newOpenMarkersDrawer = !state.openMarkersDrawer;
    return {
      openContentDrawer: false,
      openMarkersDrawer: newOpenMarkersDrawer,
      openMessagesDrawer: newOpenMarkersDrawer ? false : state.openMessagesDrawer,
      openRutasDrawer: newOpenMarkersDrawer ? false : state.openRutasDrawer,
      openUsersDrawer: newOpenMarkersDrawer ? false : state.openUsersDrawer,
      openStatisticsDrawer: newOpenMarkersDrawer ? false : state.openStatisticsDrawer,
      openRutaRecordsDrawer: newOpenMarkersDrawer ? false : state.openRutaRecordsDrawer,
      showButttonFilter: newOpenMarkersDrawer ? true : state.showButttonFilter,
      searchBarState: {
        text: newOpenMarkersDrawer ? SearchBarText.Hallazgo : state.searchBarState.text,
        toggleFn: state.toggleMarkersDrawer
      },
      currentComponent: {type: ComponentTypeEnum.Hallazgo, props: null}
    };
  }),
  toggleRutasDrawer: () => set((state) => {
    const newOpenRutasDrawer = !state.openRutasDrawer;
    return {
      openContentDrawer: false,
      openRutasDrawer: newOpenRutasDrawer,
      openMessagesDrawer: newOpenRutasDrawer ? false : state.openMessagesDrawer,
      openMarkersDrawer: newOpenRutasDrawer ? false : state.openMarkersDrawer,
      openUsersDrawer: newOpenRutasDrawer ? false : state.openUsersDrawer,
      openStatisticsDrawer: newOpenRutasDrawer ? false : state.openStatisticsDrawer,
      showButttonFilter: newOpenRutasDrawer ? false : state.showButttonFilter,
      searchBarState: {
        text: newOpenRutasDrawer ? SearchBarText.Ruta : state.searchBarState.text,
        toggleFn: state.toggleRutasDrawer
      },
      currentComponent: {type: ComponentTypeEnum.Ruta, props: null}
    };
  }),
  toggleRutaRecordsDrawer: () => set((state) => {
    const newOpenRutaRecordsDrawer = !state.openRutaRecordsDrawer;
    return {
      openContentDrawer: false,
      openRutaRecordsDrawer: newOpenRutaRecordsDrawer,
      openMessagesDrawer: newOpenRutaRecordsDrawer ? false : state.openMessagesDrawer,
      openMarkersDrawer: newOpenRutaRecordsDrawer ? false : state.openMarkersDrawer,
      openRutasDrawer: newOpenRutaRecordsDrawer ? false : state.openRutasDrawer,
      openUsersDrawer: newOpenRutaRecordsDrawer ? false : state.openUsersDrawer,
      openStatisticsDrawer: newOpenRutaRecordsDrawer ? false : state.openStatisticsDrawer,
      searchBarState: {
        text: newOpenRutaRecordsDrawer ? SearchBarText.RutaRecord : state.searchBarState.text,
        toggleFn: state.toggleRutaRecordsDrawer
      },
      currentComponent: {type: ComponentTypeEnum.RutaRecord, props: null}
    };
  }),
  toggleUsersDrawer: () => set((state) => {
    const newOpenUsersDrawer = !state.openUsersDrawer;
    return {
      openContentDrawer: false,
      openUsersDrawer: newOpenUsersDrawer,
      openMessagesDrawer: newOpenUsersDrawer ? false : state.openMessagesDrawer,
      openRutasDrawer: newOpenUsersDrawer ? false : state.openRutasDrawer,
      openMarkersDrawer: newOpenUsersDrawer ? false : state.openMarkersDrawer,
      openStatisticsDrawer: newOpenUsersDrawer ? false : state.openStatisticsDrawer,
      searchBarState: {
        text: newOpenUsersDrawer ? SearchBarText.Usuario : state.searchBarState.text,
        toggleFn: state.toggleUsersDrawer
      },
      currentComponent: {type: ComponentTypeEnum.Usuario, props: null}
    };
  }),
  toggleStatisticsDrawer: () => set((state) => {
    const newOpenStatisticsDrawer = !state.openStatisticsDrawer;
    return {
      openStatisticsDrawer: newOpenStatisticsDrawer,
      openMarkersDrawer: newOpenStatisticsDrawer ? false : state.openMarkersDrawer,
      openRutasDrawer: newOpenStatisticsDrawer ? false : state.openRutasDrawer,
      openUsersDrawer: newOpenStatisticsDrawer ? false : state.openUsersDrawer,
      openMessagesDrawer: newOpenStatisticsDrawer ? false : state.openMessagesDrawer,
      currentComponent: {type: ComponentTypeEnum.Estadisticas, props: null}
    };
  }),
  toggleMessagesDrawer: () => set((state) => {
    const newOpenMessagesDrawer = !state.openMessagesDrawer;
    return {
      openContentDrawer: false,
      openMessagesDrawer: newOpenMessagesDrawer,
      openMarkersDrawer: newOpenMessagesDrawer ? false : state.openMarkersDrawer,
      openRutasDrawer: newOpenMessagesDrawer ? false : state.openRutasDrawer,
      openRutaRecordsDrawer: newOpenMessagesDrawer ? false : state.openRutaRecordsDrawer,
      openUsersDrawer: newOpenMessagesDrawer ? false : state.openUsersDrawer,
      openStatisticsDrawer: newOpenMessagesDrawer ? false : state.openStatisticsDrawer,
      searchBarState: {
        text: newOpenMessagesDrawer ? SearchBarText.Mensaje : state.searchBarState.text,
        toggleFn: state.toggleMessagesDrawer
      },
      currentComponent: {type: ComponentTypeEnum.Mensaje, props: null}
    };
  }),
  toggleContentDrawer: () => set((state) => {
    const newOpenContentDrawer = !state.openContentDrawer;
    return {
      openContentDrawer: newOpenContentDrawer,
      openMarkersDrawer: newOpenContentDrawer ? false : state.openMarkersDrawer,
      openRutasDrawer: newOpenContentDrawer ? false : state.openRutasDrawer,
      openUsersDrawer: newOpenContentDrawer ? false : state.openUsersDrawer,
      openMessagesDrawer: newOpenContentDrawer ? false : state.openMessagesDrawer,
      openStatisticsDrawer: newOpenContentDrawer ? false : state.openStatisticsDrawer,
    };
  }),
  toggleFilter: () => set((state) => ({
    showButttonFilter: !state.showButttonFilter
  })),

  setSearchBarState: (updates) => set((state) => ({
    searchBarState: { ...state.searchBarState, ...updates }
  })),

  setCurrentBottomHallazgo: (params: currentBottomHallazgoType) => set({currentBottomHallazgo: params}),
  setCurrentBottomRuta: (params: currentBottomRutaType) => set({currentBottomRuta: params}),
  setCurrentBottomRutaRecord: (params: currentBottomRutaRecordType) => set({currentBottomRutaRecord: params}),
  setCurrentBottomMessage: (params: currentBottomMessageType) => set({currentBottomMessage: params}),
  setCurrentBottomUser: (params: currentBottomUserType) => set({currentBottomUser: params}),
  setCurrentBottomStatistic: (params: currentBottomStatisticType) => set({currentBottomStatistic: params}),

  resetDrawers: () => set({
    openMarkersDrawer: false,
    openContentDrawer: false,
    openMessagesDrawer: false,
    openRutasDrawer: false,
    openRutaRecordsDrawer: false,
    openUsersDrawer: false,
    openStatisticsDrawer: false,
  })
}));