import { Hallazgo } from "@/modules/hallazgos/domain/Hallazgo";

export interface HallazgoRepository {
  findAll(): Promise<Hallazgo[]>;
  findById(id: number): Promise<Hallazgo | undefined>;
  update(id: number, hallazgo: Hallazgo): Promise<void>;
}
