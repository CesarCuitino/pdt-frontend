import { create } from 'zustand';
import L from 'leaflet';

export interface MapState {
  markerRefs: Map<string, L.Marker | null>;
  draggableMarkers: Set<string>;
  currentCenterZoom: { center: [number, number]; zoom: number };
  isInteractionEnabled: boolean;
}

export interface MapAction {
  setMarkerRef: (id: string, ref: L.Marker | null) => void;
  openPopup: (id: string) => void;
  setDragging: (id: string, enable: boolean) => void;
  isDraggingEnabled: (id: string) => boolean;
}

const createCurrentCenterZoomState = () => {
  const storedData = window.localStorage.getItem("pdt_map_center_zoom");
  if (!storedData) {
    console.log("No user coords and zoom found in localstorage");
    return { center: [-36.8216493, -73.05106] as [number, number], zoom: 13 };
  }
  const parsed = JSON.parse(storedData);
  return parsed;
};

export const useMapStore = create<MapState & MapAction>((set, get) => ({
  markerRefs: new Map(),
  draggableMarkers: new Set(),
  currentCenterZoom: createCurrentCenterZoomState(),
  isInteractionEnabled: true,
  setMarkerRef: (id, ref) => set((state) => {
    if (state.markerRefs.get(id) === ref) return state;
    const newMarkerRefs = new Map(state.markerRefs);
    if (ref === null) {
      newMarkerRefs.delete(id);
    } else {
      newMarkerRefs.set(id, ref);
    }
    return { markerRefs: newMarkerRefs };
  }),
  openPopup: (id) => {
    const marker = get().markerRefs.get(id);
    if (marker) {
      marker.openPopup();
    }
  },
  setDragging: (id, enable) => {set((state) => {
    const newDraggableMarkers = new Set(state.draggableMarkers);
    const marker = state.markerRefs.get(id);

    if (marker && marker.dragging) {
      if (enable) {
        newDraggableMarkers.add(id);
        //marker.dragging.enable();
      } else {
        newDraggableMarkers.delete(id);
        //marker.dragging.disable();
      }
    }
    
    return { draggableMarkers: newDraggableMarkers };
  });
},
isDraggingEnabled: (id) => {
  const draggableMarkers = get().draggableMarkers;
  const isEnabled = draggableMarkers.has(id);
  return isEnabled;
}
}));
