import { RutaRecord } from './RutaRecord';

export interface RutaRecordRepository {
  getAll(): Promise<RutaRecord[]>;
  getById(id: number): Promise<RutaRecord | null>;
  getByUserId(userId: number): Promise<RutaRecord[] | null>;
  create(rutaRecord: Omit<RutaRecord, 'id'>): Promise<RutaRecord | null>;
  update(rutaRecord: Partial<RutaRecord> & { id: number }): Promise<RutaRecord | null>;
  remove(id: number): Promise<RutaRecord>;
}
