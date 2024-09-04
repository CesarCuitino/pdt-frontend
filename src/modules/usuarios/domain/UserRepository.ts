import { User } from "@/modules/usuarios/domain/User";
// Casos de uso asociados al usuario

// DEFINE LA INTERFAZ QUE SE IMPLEMENTARA EN LA CAPA DE INFRAESTRUCTURA
export interface UserRepository {
  //findAll(): Promise<Usuario[]>;
  //findById(id: number): Promise<User>;
  //create(usuario: Usuario): Promise<Usuario>;
  //update(usuario: Usuario): Promise<Usuario>;
  //delete(id: number): Promise<void>;
  get(id: number): Promise<User | null>;
}
