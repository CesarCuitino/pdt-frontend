import { User } from "@/modules/user/domain/User";
import { StandardResponse } from "@/shared/types";
import { Auth } from "@/modules/auth/domain/Auth";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse extends AuthState, StandardResponse {}

export interface AuthState extends Auth {
  authUser: User | null
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface RegisterResponse extends StandardResponse {
  user: User | null;
}
/* eslint-disable no-unused-vars */
export interface AuthRepository {
  login(email: string, password: string): Promise<LoginResponse>;
  logout(): Promise<void>;
  register(email: string, password: string): Promise<RegisterResponse>;
  recoverPassword(email:string): Promise<StandardResponse>;
  refreshToken(localRefreshToken:string):Promise<Auth>;
}