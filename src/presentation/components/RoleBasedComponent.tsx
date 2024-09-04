import { useAppSelector } from "@/application/hooks/redux";

const ROLES = {
  Terreno: 2001,
  Oficina: 1984,
  Admin: 5150,
};
console.log("RoleBasedComponent before init");
const RoleBasedComponent = () => {
  console.log("RoleBasedComponent init");
  const { user } = useAppSelector((state) => state.user);

  if (user && user.roles?.includes(ROLES.Terreno)) {
    return <>Terreno RoleBasedComponent</>;
  } else if (user && user.roles?.includes(ROLES.Oficina)) {
    return <>Oficina RoleBasedComponent</>;
  } else if (user && user.roles?.includes(ROLES.Admin)) {
    return <>Admin RoleBasedComponent</>;
  } else {
    return <>Unauthorized RoleBasedComponent</>;
  }
};

export default RoleBasedComponent;
