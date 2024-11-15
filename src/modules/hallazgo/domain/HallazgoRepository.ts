import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { StandardResponse } from "@/shared/types";

export interface HallazgoRepository {
  getById: (hallazgoId: string) => Promise<Hallazgo | null>;
  getByRuta: (rutaId: string) => Promise<Hallazgo[]>;
  getAll: () => Promise<Hallazgo[]>;
  create: (hallazgo: Hallazgo) => Promise<Hallazgo | null>;
  update: (hallazgo: Partial<Hallazgo> & { id: string }) => Promise<Hallazgo>;
  remove: (hallazgoId: string) => Promise<Hallazgo>;
  fileUpload: (file: File) => Promise<StandardResponse>;
}