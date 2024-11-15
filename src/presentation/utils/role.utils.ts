import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo"
import { ROLES, User } from "@/modules/user/domain/User"

export function isUserTerrenoInGestion({user, hallazgo}:{user:User|null, hallazgo:Hallazgo}):boolean {
    if(user && (user.id_hallazgo_gestion_iniciada === hallazgo.id || 
        (user.roles.includes(ROLES.Terreno) && !user.id_hallazgo_gestion_iniciada))) {
            return true;
    }
    return false;
}

export function isUserRoleAdminOrOficina({user}:{user:User|null}) {
    if(user && (user.roles.includes(ROLES.Admin) || user.roles.includes(ROLES.Oficina))) {
        return true;
    }
    return false;
}

export function isUserRoleTerreno({user}:{user:User|null}) {
    //console.log("user", user);
    if(user && user.roles.includes(ROLES.Terreno)) {
        return true;
    }
    return false;
}

export function isUserRoleOficina({user}:{user:User|null}) {
    if(user && user.roles.includes(ROLES.Oficina)) {
        return true;
    }
    return false;
}

export function isUserRoleAdmin({user}:{user:User|null}) {
    if(user && user.roles.includes(ROLES.Admin)) {
        return true;
    }
    return false;
}

export const printRole = (roles: number[] | undefined): string => {
    if (!roles || roles.length === 0) {
      return "Sin rol asignado";
    }
    const roleNames = {
      [ROLES.Terreno]: "Terreno",
      [ROLES.Oficina]: "Oficina",
      [ROLES.Admin]: "Administrador"
    };
    return roles.map(role => roleNames[role as keyof typeof roleNames] || "Rol desconocido").join(", ");
};