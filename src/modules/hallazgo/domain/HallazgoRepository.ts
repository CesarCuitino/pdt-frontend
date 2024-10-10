import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";

export interface HallazgoRepository {
  getById: (hallazgoId: number) => Promise<Hallazgo | null>;
  getByRuta: (rutaId: number) => Promise<Hallazgo[]>;
  getAll: () => Promise<Hallazgo[]>;
  create: (hallazgo: Hallazgo) => Promise<Hallazgo | null>;
  update: (hallazgo: Partial<Hallazgo> & { id: number }) => Promise<Hallazgo>;
  remove: (hallazgoId: number) => Promise<Hallazgo>;
}
