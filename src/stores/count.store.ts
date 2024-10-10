import { create } from 'zustand';

interface CountState {
  hallazgoQty: number;
  rutaQty: number;
  messageQty: number;
}

interface CountAction {
  setHallazgoQty: (count:number) => void,
  setRutaQty: (count:number) => void,
  setMessageQty: (count:number) => void,
}

export const useCountStore = create<CountState & CountAction>((set) => ({
  hallazgoQty: 0,
  rutaQty: 0,
  messageQty: 0,
  setHallazgoQty: (count:number) => set((_state) => ({ hallazgoQty: count })),
  setRutaQty: (count:number) => set((_state) => ({ rutaQty: count })),
  setMessageQty: (count:number) => set((_state) => ({ messageQty: count })),
}));
