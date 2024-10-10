import { Ruta } from './Ruta';

export interface RutaRepository {
  getAll(): Promise<Ruta[]>;
  getById(id: number): Promise<Ruta | null>;
  create(ruta: Omit<Ruta, 'id'>): Promise<Ruta>;
  update(id: number, ruta: Partial<Ruta>): Promise<Ruta | null>;
  remove(id: number): Promise<Ruta>;
}
