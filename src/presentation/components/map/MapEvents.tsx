import { useEffect, useCallback, useRef } from "react";
import { useMap } from "react-leaflet";
import { useDrawerStore } from "@/stores/drawer.store";


const MAP_INTERACTION_METHODS = [
  'touchZoom', 'doubleClickZoom', 'scrollWheelZoom', 'boxZoom', 'keyboard', 'tap', 'dragging'
];

const DRAWER_IDS = [
  'search-container', 'hallazgo-drawer-left', 'user-drawer-left',
  'ruta-drawer-left', 'ruta-record-drawer-left', 'message-drawer-left',
  'statistic-drawer-left', 'hallazgo-drawer-bottom', 'ruta-drawer-bottom', 'ruta-record-drawer-bottom', 'message-drawer-bottom', 'statistic-drawer-bottom'
];

export const MapEvents = () => {

  const map = useMap();
  const isMapTrackingEnabled = useRef(true);
  const isMapInteractionEnabled = useRef(true);
  const { openDrawers, bottomComponents } = useDrawerStore();

  const isMouseOverDrawer = (event: MouseEvent) => {
    const drawerElements = DRAWER_IDS.map(id => document.getElementById(id)).filter(Boolean);
    return drawerElements.some(element => element?.contains(document.elementFromPoint(event.clientX, event.clientY)));
  }

  const setMapInteractions = useCallback((enable: boolean) => {
    MAP_INTERACTION_METHODS.forEach(method => {
      const mapMethod = map[method as keyof typeof map];
      if (typeof mapMethod === 'object' && 'enable' in mapMethod && 'disable' in mapMethod) {
        enable ? mapMethod.enable() : mapMethod.disable();
      }
    });
    isMapInteractionEnabled.current = enable;
    console.log(`${enable ? 'enable' : 'disable'}MapInteractions`);
  }, [map]);

  const handleDrawerInteraction = useCallback((event: MouseEvent) => {
      
    const isAllDrawerClosed = () => {
      // Verifica si todos los drawers laterales están cerrados
      const allSideDrawersClosed = Object.values(openDrawers).every(drawer => !drawer);
      // Verifica si todos los drawers inferiores están cerrados
      const allBottomDrawersClosed = Object.values(bottomComponents).every(component => !component.isOpen);
      
      return allSideDrawersClosed && allBottomDrawersClosed;
    }

    // Si el mouse está sobre algún drawer o hay algún drawer abierto, deshabilita las interacciones del mapa
    console.log("isMouseOverDrawer",isMouseOverDrawer(event));
    console.log("isAllDrawerClosed",isAllDrawerClosed());
    const shouldEnableInteractions = !isMouseOverDrawer(event) || isAllDrawerClosed();
    console.log("shouldEnableInteractions",shouldEnableInteractions);
    setMapInteractions(shouldEnableInteractions);
  }, [setMapInteractions, openDrawers, bottomComponents]);

  useEffect(() => {
    const handleMoveEnd = () => {
      if (isMapTrackingEnabled.current) {
        const center = map.getCenter();
        const zoom = map.getZoom();
        const newCenterZoom = { center, zoom };
        window.localStorage.setItem("pdt_map_center_zoom", JSON.stringify(newCenterZoom));
      }
    };
    map.on('moveend', handleMoveEnd);
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, isMapTrackingEnabled]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    let drawerElements: any[] = [];

    const setupEventListeners = () => {
      setTimeout(() => {
        drawerElements = DRAWER_IDS.map(id => document.getElementById(id)).filter(Boolean);
        //console.log("drawerElements", drawerElements);
        
        drawerElements.forEach(element => {
          element?.addEventListener('mouseenter', handleDrawerInteraction);
          element?.addEventListener('mouseleave', handleDrawerInteraction);
        });
      }, 500);
    };

    const removeEventListeners = () => {
      drawerElements.forEach(element => {
        element?.removeEventListener('mouseenter', handleDrawerInteraction);
        element?.removeEventListener('mouseleave', handleDrawerInteraction);
      });
    };

    const handleMediaChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setupEventListeners();
      } else {
        removeEventListeners();
      }
    };

    handleMediaChange(mediaQuery);
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      removeEventListeners();
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [handleDrawerInteraction]);

  useEffect(() => {
    (window as any).disableMapTracking = () => {
      isMapTrackingEnabled.current = false;
    };
    (window as any).enableMapTracking = () => {
      isMapTrackingEnabled.current = true;
    };
    (window as any).disableMapInteractions = () => {
      setMapInteractions(false);
    };
    (window as any).enableMapInteractions = () => {
      setMapInteractions(true);
    };
    (window as any).handleDrawerInteraction = handleDrawerInteraction;
  }, [setMapInteractions, handleDrawerInteraction]);

  return null;
};

export default MapEvents;
