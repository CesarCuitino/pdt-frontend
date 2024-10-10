import hmacSHA512 from "crypto-js/hmac-sha512";
import { User } from "@/modules/user/domain/User";

interface JWTHeader {
  alg: string;
  typ: string;
}

export interface JWTPayload {
  iat?: number;
  exp?: number;
  user: User;
}

export function base64UrlEncode(str: string | object): string {
  if (typeof str !== "string") {
    str = JSON.stringify(str);
  }

  return btoa(str).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

export function base64UrlDecode(str: string): string {
  // Rellenar con caracteres '='
  const padding = "=".repeat((4 - (str.length % 4)) % 4);
  const base64 = (str + padding).replace(/-/g, "+").replace(/_/g, "/");
  return atob(base64);
}

export function parseJWT(
  token: string
): { header: JWTHeader; payload: JWTPayload } | null {
  const parts = token.split(".");
  if (parts.length !== 3) {
    return null; // Token no válido
  }

  const header = JSON.parse(base64UrlDecode(parts[0]));
  const payload = JSON.parse(base64UrlDecode(parts[1]));

  return { header, payload };
}

export function isTokenExpired(payload: JWTPayload): boolean {
  const currentTime = Math.floor(Date.now() / 1000);
  return payload.exp !== undefined && payload.exp < currentTime;
}

export function generateJWT(
  header: JWTHeader,
  payload: JWTPayload,
  secret: string
): string {
  // Codificar el encabezado y el payload
  const encodedHeader = base64UrlEncode(header);
  const encodedPayload = base64UrlEncode(payload);

  // Crear la firma
  const signature = hmacSHA512(`${encodedHeader}.${encodedPayload}`, secret);
  const encodedSignature = base64UrlEncode(signature);

  // Retornar el JWT
  return `${encodedHeader}.${encodedPayload}.${encodedSignature}`;
}

// Definir el encabezado y el payload
export const header: JWTHeader = {
  alg: "HS256",
  typ: "JWT",
};
