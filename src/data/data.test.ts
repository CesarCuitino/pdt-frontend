import { Hallazgo, validateHallazgoArray } from "@/modules/hallazgo/domain/Hallazgo";
import { User, validateUserArray } from "@/modules/user/domain/User";
import { PendingOperation } from "@/modules/pending_operation/domain/PendingOperation";
import Dexie, { type EntityTable } from "dexie";
import HallazgosJSON from "./hallazgos.json";
import UsuariosJSON from "./usuarios.json";
import RutasJSON from "./rutas.json";
import MessagesJSON from "./messages.json";
import RutaRecordsJSON from "./ruta_records.json";
import { Message, validateMessageArray } from "@/modules/messages/domain/Message";
import { Ruta, validateRutaArray } from "@/modules/ruta/domain/Ruta";
import { RutaRecord, validateRutaRecordArray } from "@/modules/ruta_record/domain/RutaRecord";

class PDTDataBase extends Dexie {
  hallazgos!: EntityTable<
    Hallazgo,
    "id" // primary key "id" (for the typings only)
  >;
  messages!: EntityTable<
    Message,
    "id" // primary key "id" (for the typings only)
  >;
  users!: EntityTable<
    User,
    "id" // primary key "id" (for the typings only)
  >;
  rutas!: EntityTable<
    Ruta,
    "id" // primary key "id" (for the typings only)
  >;
  ruta_records!: EntityTable<
    RutaRecord,
    "id" // primary key "id" (for the typings only)
  >;
  operaciones_pendientes!: EntityTable<
    PendingOperation,
    "id" // primary key "id" (for the typings only)
  >;
  constructor() {
    super("PDTDataBase");
    this.version(4).stores({
      hallazgos: "id, nombre, macroubicacion, gravedad, aspecto_fiscalizacion, id_ruta, id_responsable",
      users: "id, nombre, apellido_paterno, apellido_materno, rut, email",
      operaciones_pendientes: "id",
      messages: "id, title, content, tag, user_id",
      rutas: "id, nombre",
      ruta_records: "id, user_id, ruta_id, fecha_limite, fecha_inicio, fecha_asignacion, ruta_status",
    });
  }
}
const db = new PDTDataBase();

db.on("populate", async () => {
  // Código para insertar datos iniciales
  if(validateHallazgoArray(HallazgosJSON)){
    console.log("bulkAdd HallazgosJSON", HallazgosJSON);
    await db.hallazgos.bulkAdd(HallazgosJSON as Hallazgo[]);
  }
  if(validateRutaArray(RutasJSON)){
    console.log("bulkAdd RutasJSON", RutasJSON);
    await db.rutas.bulkAdd(RutasJSON as Ruta[]);
  }
  if(validateMessageArray(MessagesJSON)){
    console.log("bulkAdd MessagesJSON", MessagesJSON);
    await db.messages.bulkAdd(MessagesJSON as Message[]);
  }
  if(validateUserArray(UsuariosJSON)){
    console.log("bulkAdd UsuariosJSON", UsuariosJSON);
    await db.users.bulkAdd(UsuariosJSON as User[]);
  }
  if(validateRutaRecordArray(RutaRecordsJSON)){
    console.log("bulkAdd RutaRecordsJSON", RutaRecordsJSON);
    await db.ruta_records.bulkAdd(RutaRecordsJSON as RutaRecord[]);
  }
});

export { db };
