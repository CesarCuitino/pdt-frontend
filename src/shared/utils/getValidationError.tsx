import { TypeWithKey } from "@/shared/types";

export const getValidationError = (errorCode: any) => {
  const codeMatcher: TypeWithKey<string> = {
    ERR_NETWORK: "No se pudo conectar con el servidor",
    ERR_BAD_RESPONSE: "Error interno en el servidor",
    ERR_BAD_REQUEST: "No autorizado",
  };
  return codeMatcher[errorCode];
};
