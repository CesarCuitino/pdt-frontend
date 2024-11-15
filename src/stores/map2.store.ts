import { create } from 'zustand';
import L from 'leaflet';

interface MapState {
  markerRefs: Map<number, L.Marker | null>;
  draggableMarkers: Set<number>;
  currentCenter: [number, number];
  currentZoom: number;
}

interface MapAction {
  setMarkerRef: (id: number, ref: L.Marker | null) => void;
  openPopup: (id: number) => void;
  enableDragging: (id: number) => void;
  disableDragging: (id: number) => void;
  isDraggingEnabled: (id: number) => boolean;
  setCurrentCenter: (center: [number, number]) => void;
  setCurrentZoom: (zoom: number) => void;
}

const createCurrentCenterState = ():[number, number] => {
  const UserCoords = window.localStorage.getItem("pdt_map_center");
  if (!UserCoords) {
    console.log("No user coords found in localstorage");
    return [-36.8216493, -73.05106];
  }
  const parsed = JSON.parse(UserCoords);
  console.log("Parsed user coords", parsed);
  return [parsed.lat, parsed.lng];
};

const createCurrentZoomState = ():number => {
  const zoom = window.localStorage.getItem("pdt_map_zoom");
  return zoom ? parseInt(zoom) : 13;
};

export const useMapStore = create<MapState & MapAction>((set, get) => ({
  markerRefs: new Map(),
  draggableMarkers: new Set(),
  currentCenter: createCurrentCenterState(),
  currentZoom: createCurrentZoomState(),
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
  enableDragging: (id) => set((state) => {
    const newDraggableMarkers = new Set(state.draggableMarkers);
    newDraggableMarkers.add(id);
    const marker = state.markerRefs.get(id);
    if (marker && marker.dragging) {
      marker.dragging.enable();
    }
    return { draggableMarkers: newDraggableMarkers };
  }),
  disableDragging: (id) => set((state) => {
    console.log("Disabling dragging in store", id);
    const newDraggableMarkers = new Set(state.draggableMarkers);
    newDraggableMarkers.delete(id);
    const marker = state.markerRefs.get(id);
    if (marker && marker.dragging) {
      console.log("Disabling dragging in store success?", id);
      marker.dragging.disable();
    }
    return { draggableMarkers: newDraggableMarkers };
  }),
  isDraggingEnabled: (id) => get().draggableMarkers.has(id),
  setCurrentCenter: (center) => {
    window.localStorage.setItem("pdt_map_center", JSON.stringify({ lat: center[0], lng: center[1] }));
    set({ currentCenter: center });
  },
  setCurrentZoom: (zoom) => {
    window.localStorage.setItem("pdt_map_zoom", zoom.toString());
    set({ currentZoom: zoom });
  },
}));