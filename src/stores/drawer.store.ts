import { create } from 'zustand';
import { Message } from '@/modules/messages/domain/Message';
import { User } from '@/modules/user/domain/User';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';

// Enums
export enum SearchBarText {
  Hallazgo = "Buscar Hallazgos...",
  Ruta = "Buscar Rutas...",
  RutaRecord = "Buscar Rutas...",
  Mensaje = "Buscar Mensajes...",
  Usuario = "Buscar Usuarios..."
}

export enum DrawersEnum {
  Hallazgo = "hallazgo",
  Ruta = "ruta",
  RutaRecord = "rutaRecord",
  Mensaje = "message",
  Usuario = "user",
  Estadisticas = "statistic",
}

// Types
type SearchBarState = {
  key: DrawersEnum;
  text: SearchBarText;
  toggleFn: () => void;
}

type BottomComponentState<T> = {
  data: T | null;
  isOpen: boolean;
  zIndex: number;
}

type DrawerState = {
  openDrawers: Record<DrawersEnum, boolean>;
  showButtonFilter: boolean;
  searchBarState: SearchBarState;
  bottomComponents: {
    hallazgo: BottomComponentState<Hallazgo>;
    ruta: BottomComponentState<Ruta>;
    rutaRecord: BottomComponentState<RutaRecord>;
    message: BottomComponentState<Message>;
    user: BottomComponentState<User>;
    statistic: BottomComponentState<any>;
  };
}

type DrawerAction = {
  setOpenDrawer: (drawerName: DrawersEnum, open: boolean) => void;
  toggleDrawer: (drawerName: DrawersEnum) => void;
  toggleFilter: () => void;
  setSearchBarState: (updates: Partial<SearchBarState>) => void;
  setBottomComponent: <T>(componentName: DrawersEnum, params: BottomComponentState<T>) => void;
  resetDrawers: () => void;
}

// Helper functions
const createInitialState = (): DrawerState => ({
  openDrawers: {
    hallazgo: false,
    message: false,
    ruta: false,
    rutaRecord: false,
    user: false,
    statistic: false,
  },
  showButtonFilter: true,
  searchBarState: { 
    key: DrawersEnum.Hallazgo,
    text: SearchBarText.Hallazgo, 
    toggleFn: () => {} 
  },
  bottomComponents: {
    hallazgo: { data: null, isOpen: false, zIndex: 1000 },
    ruta: { data: null, isOpen: false, zIndex: 1000 },
    rutaRecord: { data: null, isOpen: false, zIndex: 1000 },
    message: { data: null, isOpen: false, zIndex: 1000 },
    user: { data: null, isOpen: false, zIndex: 1000 },
    statistic: { data: null, isOpen: false, zIndex: 1000 },
  },
});

const getSearchBarTextForDrawer = (drawerName: DrawersEnum): SearchBarText => {
  const mapping: Record<string, SearchBarText> = {
    hallazgo: SearchBarText.Hallazgo,
    ruta: SearchBarText.Ruta,
    rutaRecord: SearchBarText.RutaRecord,
    message: SearchBarText.Mensaje,
    user: SearchBarText.Usuario,
  };
  return mapping[drawerName] || SearchBarText.Hallazgo;
};

// Main store
export const useDrawerStore = create<DrawerState & DrawerAction>((set) => ({
  ...createInitialState(),

  setOpenDrawer: (drawerName: DrawersEnum, open: boolean) => 
    set(state => ({ openDrawers: { ...state.openDrawers, [drawerName]: open } })),

  toggleDrawer: (drawerName: DrawersEnum) => set(state => {
    const newOpenDrawers = { ...state.openDrawers };
    Object.keys(newOpenDrawers).forEach(key => {
      console.log("key",key);
      newOpenDrawers[key as keyof typeof newOpenDrawers] = key === drawerName ? !newOpenDrawers[key as keyof typeof newOpenDrawers] : false;
    });

    const showButtonFilter = drawerName === DrawersEnum.Hallazgo ? !state.openDrawers.hallazgo : false;
    console.log("newOpenDrawers",newOpenDrawers);
    const isAllDrawersClosed = Object.values(newOpenDrawers).every(drawer => !drawer);
    if(isAllDrawersClosed){
      (window as any).enableMapInteractions();
    } else {
      (window as any).disableMapInteractions();
    }
    return {
      openDrawers: newOpenDrawers,
      showButtonFilter,
      searchBarState: {
        key: drawerName,
        text: getSearchBarTextForDrawer(drawerName),
        toggleFn: () => useDrawerStore.getState().toggleDrawer(drawerName)
      }
    };
  }),

  toggleFilter: () => set(state => ({ showButtonFilter: !state.showButtonFilter })),

  setSearchBarState: (updates) => set(state => ({
    searchBarState: { ...state.searchBarState, ...updates }
  })),

  setBottomComponent: (componentName, params) => set(state => ({
    bottomComponents: { ...state.bottomComponents, [componentName]: params }
  })),

  resetDrawers: () => set(state => ({
    openDrawers: Object.fromEntries(
      Object.keys(state.openDrawers).map(key => [key, false])
    ) as Record<DrawersEnum, boolean>,
    searchBarState: { 
      key: DrawersEnum.Hallazgo,
      text: SearchBarText.Hallazgo, 
      toggleFn: () => {} 
    }
  })),
}));
