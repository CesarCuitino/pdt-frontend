// Usuario/infrastructure/FakeAuthRepository.ts
import { User } from "@/modules/usuarios/domain/User";
import { UserRepository } from "@/modules/usuarios/domain/UserRepository";
import { ROLES } from "@/modules/usuarios/domain/User";

const FAKE_USER: User = {
  id: 1,
  nombre: "Lucho Terreno",
  email: "terreno@test.com",
  roles: [ROLES.Terreno, ROLES.Oficina, ROLES.Admin],
  active: true,
  empresa: {
    nombre: "Empresa Test",
  },
};

export const FakeUserRepository: UserRepository = {
  get: async (id: number): Promise<User | null> => {
    console.log(id);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return FAKE_USER;
  },
};
