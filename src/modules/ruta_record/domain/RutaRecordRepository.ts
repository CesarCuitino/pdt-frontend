import { RutaRecord } from './RutaRecord';

export interface RutaRecordRepository {
  getAll(): Promise<RutaRecord[]>;
  getById(id: string): Promise<RutaRecord | null>;
  getByUserId(userId: string): Promise<RutaRecord[] | null>;
  create(rutaRecord: Omit<RutaRecord, 'id'>): Promise<RutaRecord | null>;
  update(rutaRecord: Partial<RutaRecord> & { id: string }): Promise<RutaRecord | null>;
  remove(id: string): Promise<RutaRecord>;
}
