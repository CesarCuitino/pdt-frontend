// Logica de negocio asociada a la autenticacion
//import { User } from "@/modules/usuarios/domain/User";

export interface AuthRepository {
  login(email: string, password: string): Promise<any>;
  logout(): Promise<void>;
  //getCurrentUser(): Promise<User | null>;
}
