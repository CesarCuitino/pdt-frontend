import { Ruta } from './Ruta';

export interface RutaRepository {
  getAll(): Promise<Ruta[]>;
  getById(id: string): Promise<Ruta | null>;
  create(ruta: Omit<Ruta, 'id'>): Promise<Ruta>;
  update(id: string, ruta: Partial<Ruta>): Promise<Ruta | null>;
  remove(id: string): Promise<Ruta>;
}
