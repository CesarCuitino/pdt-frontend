export interface AuthenticateUser {
  id: number;
  nombre: string;
  email: string;
  roles: ROLES[];
  active: boolean;
  empresa: {
    nombre: string;
  };
}

export interface User {
  id: number;
  nombre: string;
  email: string;
  roles: ROLES[];
  active: boolean;
  empresa: {
    nombre: string;
  };
}

export enum ROLES {
  Terreno = 1234,
  Oficina = 5678,
  Admin = 9101,
}

export function isUserEmailIsValid(_email: string): boolean {
  return true;
}

export function ensureUserEmailIsValid(email: string): boolean {
  if (!isUserEmailIsValid(email)) {
    throw new Error("Email is not valid");
  }
  return true;
}
