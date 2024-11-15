import React, { useState } from 'react';
import { Outlet, Navigate } from "react-router-dom";
import { Badge, Flex, Menu, MenuProps, Typography } from "antd";
import { CiAlignBottom, CiLocationOn, CiMail, CiMap, CiUser } from "react-icons/ci";
import { useResponsive } from "@/hooks/useResponsive";
import { DrawersEnum, useDrawerStore } from "@/stores/drawer.store";
import UserStatus from "@/presentation/components/users/UserStatus";
import UserProfile from "@/presentation/components/users/UserProfile";
import { useAuthStore } from "@/stores/auth.store";
import { useCountStore } from "@/stores/count.store";
import { isUserRoleAdmin, isUserRoleAdminOrOficina, isUserRoleTerreno } from "@/presentation/utils/role.utils";

const { Text } = Typography;

type MenuItem = Required<MenuProps>['items'][number];

const PrivateLayout: React.FC = () => {
  const authUser = useAuthStore((state) => state.authUser);
  //console.log("authUser en PrivateLayout", authUser);
  const { hallazgoQty, rutaQty, messageQty } = useCountStore();
  const { lg, max_lg } = useResponsive();
  const { toggleDrawer, setBottomComponent } = useDrawerStore();
  /*const toggleDrawer = useDrawerStore((state) => state.toggleDrawer);
  const setBottomComponent = useDrawerStore((state) => state.setBottomComponent);*/
  const [currentMenu, setCurrentMenu] = useState(DrawersEnum.Hallazgo);

  if (!authUser) return <Navigate to="/login" replace />;

  const menuItems: MenuItem[] = [
    { label: "Hallazgos", key: DrawersEnum.Hallazgo },
    ...(isUserRoleTerreno({user: authUser}) ? [{ label: "Rutas", key: DrawersEnum.Ruta }] : []),
    ...(isUserRoleAdmin({user: authUser}) ? [{ label: "Rutas", key: DrawersEnum.Ruta }] : []),
    ...(isUserRoleAdminOrOficina({user: authUser}) ? [
      { label: "Estadísticas", key: DrawersEnum.Estadisticas },
      { label: "RRHH", key: DrawersEnum.Usuario }
    ] : []),
    { label: "Mensajería", key: DrawersEnum.Mensaje }
  ];

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    const selectedMenu = e.key as DrawersEnum;
    if(selectedMenu === DrawersEnum.Estadisticas) {
      setBottomComponent(DrawersEnum.Estadisticas, {data: null, isOpen: true, zIndex: 1000})
    } else {
      console.log("handleMenuClick",selectedMenu);
      toggleDrawer(selectedMenu)
    }
    setCurrentMenu(selectedMenu);
  };

  const renderBottomMenu = () => (
    <Flex justify="center" align="bottom" gap="2.5rem" style={{ position: "sticky", width: "100%", bottom: 0, right: 0, left: 0, margin: "auto", zIndex: 1000, backgroundColor: "white", padding: "1rem"}}>
      <Badge onClick={() => toggleDrawer(DrawersEnum.Hallazgo)} count={hallazgoQty}>
        <CiMap size="32" color="#475569"/>
      </Badge>
      {isUserRoleAdmin({user:authUser}) || isUserRoleTerreno({user:authUser}) && 
      <Badge onClick={() => toggleDrawer(DrawersEnum.Ruta)} count={rutaQty} overflowCount={10}>
        <CiLocationOn size="32" color="#475569"/>
      </Badge>}
      {/*isUserRoleTerreno({user:authUser}) && 
      <Badge onClick={() => toggleDrawer(DrawersEnum.RutaRecord)} count={rutaQty} overflowCount={10}>
        <CiLocationOn size="32" color="#475569"/>
      </Badge>*/}
      <Badge onClick={() => toggleDrawer(DrawersEnum.Mensaje)} count={messageQty} overflowCount={99}>
        <CiMail size="32" color="#475569"/>
      </Badge>
      {isUserRoleAdminOrOficina({user:authUser}) && <>
        <CiUser onClick={() => toggleDrawer(DrawersEnum.Usuario)} size="32" color="#475569"/>
        <CiAlignBottom onClick={()=>{setBottomComponent(DrawersEnum.Estadisticas, {data: null, isOpen: true, zIndex: 1000})}} size="32" color="#475569"/>
      </>}
    </Flex>
  );

  return (
    <Flex vertical style={{ width: "100%", position:"fixed", top:0, left:0, right:0, bottom:0 }}>
      <Flex align="center" gap="middle" style={{ width: "100%", padding:"1rem 24px 1rem 24px" }}>
        <Flex><Text style={{fontWeight:"bold"}}>MARCA</Text></Flex>
        {lg && 
        <Flex flex={1}>
          <Menu onClick={handleMenuClick} selectedKeys={[currentMenu]} mode="horizontal" items={menuItems} style={{ width: '100%' }} />
        </Flex>
        }
        <Flex gap="middle" align="center" style={{marginLeft:"auto"}}>
          {isUserRoleTerreno({user:authUser}) && <UserStatus user={authUser} />}
          <UserProfile />
        </Flex>
      </Flex>
      <Flex style={{ display: "flex", flexDirection: "column", height: lg ? "100vh" : "calc(100vh - 8rem)" }}>
        <Outlet />
      </Flex>
      {max_lg && renderBottomMenu()}
    </Flex>
  );
}

export default PrivateLayout;