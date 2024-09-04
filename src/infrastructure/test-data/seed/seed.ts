import { User } from "@/modules/usuarios/domain/User";
//import { Hallazgo } from "@/modules/hallazgos/domain/Hallazgo";
import { PendingOperation } from "@/modules/pending-operations/domain/PendingOperation";
import Dexie, { type EntityTable } from "dexie";
//import HallazgosJSON from "./hallazgos.json";
import UsuariosJSON from "./usuarios.json";

class PDTDataBase extends Dexie {
  /*hallazgos!: EntityTable<
    Hallazgo,
    "id" // primary key "id" (for the typings only)
  >;*/
  users!: EntityTable<
    User,
    "id" // primary key "id" (for the typings only)
  >;
  pending_operations!: EntityTable<
    PendingOperation,
    "id" // primary key "id" (for the typings only)
  >;
  constructor() {
    super("PDTDataBase");
    this.version(4).stores({
      hallazgos: "id, nombre",
      users: "id, nombre, email",
      pending_operations: "id",
    });
  }
}
const db = new PDTDataBase();

db.on("populate", async () => {
  // Código para insertar datos iniciales
  //await db.hallazgos.bulkAdd(HallazgosJSON); TODO: verificar que pueda guardar arrays
  await db.users.bulkAdd(UsuariosJSON);
});

export { db };
