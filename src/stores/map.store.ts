import { create } from 'zustand';
import L from 'leaflet';

interface MapState {
  markerRefs: Map<number, L.Marker | null>;
  draggableMarkers: Set<number>;
}

interface MapAction {
  setMarkerRef: (id: number, ref: L.Marker | null) => void;
  openPopup: (id: number) => void;
  enableDragging: (id: number) => void;
  disableDragging: (id: number) => void;
  isDraggingEnabled: (id: number) => boolean;
}

export const useMapStore = create<MapState & MapAction>((set, get) => ({
  markerRefs: new Map(),
  draggableMarkers: new Set(),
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
}));