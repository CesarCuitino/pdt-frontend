import { describe, it, expect } from 'vitest';
import { isUserTerrenoInGestion, isUserRoleAdminOrOficina, isUserRoleTerreno, isUserRoleAdmin, printRole, isUserRoleOficina } from '../role.utils';
import { ROLES, User } from '@/modules/user/domain/User';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';

describe('Funciones de utilidad de roles', () => {
  const mockUser = {
    id: '1',
    roles: [ROLES.Terreno],
    id_hallazgo_gestion_iniciada: null,
  } as User;

  const mockHallazgo = {
    id: '1',
  } as Hallazgo;

  describe('isUserTerrenoInGestion', () => {
    it('debe retornar true si el usuario es Terreno y no tiene gestión iniciada', () => {
      expect(isUserTerrenoInGestion({ user: mockUser, hallazgo: mockHallazgo })).toBe(true);
    });

    it('debe retornar true si el usuario tiene gestion iniciada para el hallazgo', () => {
      const userConGestion = { ...mockUser, id_hallazgo_gestion_iniciada: '1' };
      expect(isUserTerrenoInGestion({ user: userConGestion, hallazgo: mockHallazgo })).toBe(true);
    });

    it('debe retornar false si el usuario no es Terreno o tiene otra gestión iniciada', () => {
      const userOtroRol = { ...mockUser, roles: [ROLES.Oficina] };
      expect(isUserTerrenoInGestion({ user: userOtroRol, hallazgo: mockHallazgo })).toBe(false);
    });
  });

  describe('isUserRoleAdminOrOficina', () => {
    it('debe retornar true si el usuario es Admin', () => {
      const adminUser = { ...mockUser, roles: [ROLES.Admin] };
      expect(isUserRoleAdminOrOficina({ user: adminUser })).toBe(true);
    });

    it('debe retornar true si el usuario es Oficina', () => {
      const oficinaUser = { ...mockUser, roles: [ROLES.Oficina] };
      expect(isUserRoleAdminOrOficina({ user: oficinaUser })).toBe(true);
    });

    it('debe retornar false si el usuario no es Admin ni Oficina', () => {
      expect(isUserRoleAdminOrOficina({ user: mockUser })).toBe(false);
    });
  });

  describe('isUserRoleTerreno', () => {
    it('debe retornar true si el usuario es Terreno', () => {
      expect(isUserRoleTerreno({ user: mockUser })).toBe(true);
    });

    it('debe retornar false si el usuario no es Terreno', () => {
      const noTerrenoUser = { ...mockUser, roles: [ROLES.Oficina] };
      expect(isUserRoleTerreno({ user: noTerrenoUser })).toBe(false);
    });
  });

  describe('isUserRoleAdmin', () => {
    it('debe retornar true si el usuario es Admin', () => {
      const adminUser = { ...mockUser, roles: [ROLES.Admin] };
      expect(isUserRoleAdmin({ user: adminUser })).toBe(true);
    });

    it('debe retornar false si el usuario no es Admin', () => {
      expect(isUserRoleAdmin({ user: mockUser })).toBe(false);
    });
  });

  describe('printRole', () => {
    it('debe retornar "Sin rol asignado" si no hay roles', () => {
      expect(printRole([])).toBe('Sin rol asignado');
    });

    it('debe retornar los nombres de los roles correctamente', () => {
      expect(printRole([ROLES.Terreno, ROLES.Oficina])).toBe('Terreno, Oficina');
    });

    it('debe manejar roles desconocidos', () => {
      expect(printRole([999])).toBe('Rol desconocido');
    });
  });

  describe('isUserRoleOficina', () => {
    it('debe retornar true si el usuario es Oficina', () => {
      const oficinaUser = { ...mockUser, roles: [ROLES.Oficina] };
      expect(isUserRoleOficina({ user: oficinaUser })).toBe(true);
    });

    it('debe retornar false si el usuario no es Oficina', () => {
      expect(isUserRoleOficina({ user: mockUser })).toBe(false);
    });
  });
});
