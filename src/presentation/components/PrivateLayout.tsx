import { Outlet, Navigate } from "react-router-dom";
import { Badge, Flex, Menu, MenuProps, Typography } from "antd";
import { useState } from "react";
import { CiAlignBottom, CiLocationOn, CiMail, CiMap, CiUser } from "react-icons/ci";
import { useResponsive } from "@/hooks/useResponsive";
import { useDrawerStore } from "@/stores/drawer.store";
import UserStatus from "@/presentation/components/users/UserStatus";
import UserProfile from "./users/UserProfile";
import { useAuthStore } from "@/stores/auth.store";
import { useCountStore } from "@/stores/count.store";
import { isUserRoleAdmin, isUserRoleAdminOrOficina, isUserRoleTerreno } from "@/presentation/utils/role.utils";

const { Text } = Typography;

export default function PrivateLayout() {
  
  const authUser = useAuthStore((state) => state.authUser);

  const { hallazgoQty, rutaQty, messageQty } = useCountStore();

  const { lg, max_lg } = useResponsive();
  const { toggleRutasDrawer, toggleMarkersDrawer, toggleMessagesDrawer, toggleUsersDrawer, setCurrentBottomStatistic, toggleRutaRecordsDrawer } = useDrawerStore();
  
  type MenuItem = Required<MenuProps>['items'][number];

  const items: MenuItem[] = [
    {
      label: <span onClick={toggleMarkersDrawer}>Hallazgos</span>,
      key: 'hallazgos',
    }
  ];

  if (isUserRoleTerreno({user:authUser})) {
    items.push({
      label: <span onClick={toggleRutaRecordsDrawer}>Rutas</span>,
      key: 'rutas_record',
    });
  }

  if (isUserRoleAdmin({user:authUser})) {
    items.push({
      label: <span onClick={toggleRutasDrawer}>Rutas</span>,
      key: 'rutas',
    },);
  }

  if (isUserRoleAdminOrOficina({user:authUser})) {
    items.push({
      label: <span onClick={()=>{console.log("toggleEstadisticas"); setCurrentBottomStatistic({statistic: null, isOpen: true, zIndex: 1000})}}>Estadísticas</span>,
      key: 'estadisticas',
    });
    items.push({
      label: <span onClick={toggleUsersDrawer}>RRHH</span>,
      key: 'usuarios',
    });
  }

  items.push({
    label: <span onClick={toggleMessagesDrawer}>Mensajería</span>,
    key: 'mensajes',
  });
  

  const [currentMenu, setCurrentMenu] = useState('hallazgos');

  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
    setCurrentMenu(e.key);
  };
  if (!authUser) return <Navigate to="/login" replace />;
  return (
    <Flex vertical style={{ width: "100%", position:"fixed", top:0, left:0, right:0, bottom:0 }}>
      <Flex align="center" gap={"middle"} style={{ width: "100%", padding:"1rem 24px 1rem 24px" }}>
        <Flex><Text style={{fontWeight:"bold"}}>MARCA</Text></Flex>
        {lg && 
        <Flex flex={1}>
          <Menu onClick={onClick} selectedKeys={[currentMenu]} mode="horizontal" items={items} style={{ width: '100%' }} />
        </Flex>
        }
        <Flex gap={"middle"} align="center" style={{marginLeft:"auto"}}>
            {isUserRoleTerreno({user:authUser}) && <UserStatus user={authUser} />}
            <UserProfile />
        </Flex>
      </Flex>
      <Flex style={{ display: "flex", flexDirection: "column", height: lg ? "100vh" : "calc(100vh - 8rem)" }}>
        <Outlet />
      </Flex>
      {max_lg && (
      <Flex justify="center" align="bottom" gap="2.5rem" style={{ position: "sticky", width: "100%", bottom: 0, right: 0, left: 0, margin: "auto", zIndex: 1000, backgroundColor: "white", padding: "1rem"}}>
          <Badge onClick={toggleMarkersDrawer} count={hallazgoQty}>
            <CiMap size="32" color="#475569"/>
          </Badge>
          {isUserRoleAdmin({user:authUser}) && 
          <Badge onClick={toggleRutasDrawer} count={rutaQty} overflowCount={10}>
            <CiLocationOn size="32" color="#475569"/>
          </Badge>}
          {isUserRoleTerreno({user:authUser}) && 
          <Badge onClick={toggleRutaRecordsDrawer} count={rutaQty} overflowCount={10}>
            <CiLocationOn size="32" color="#475569"/>
          </Badge>}
          <Badge onClick={toggleMessagesDrawer} count={messageQty} overflowCount={99}>
            <CiMail size="32" color="#475569"/>
          </Badge>
          {isUserRoleAdminOrOficina({user:authUser}) && <>
              <CiUser onClick={toggleUsersDrawer} size="32" color="#475569"/>
              <CiAlignBottom onClick={()=>{console.log("toggleEstadisticas"); setCurrentBottomStatistic({statistic: null, isOpen: true, zIndex: 1000})}} size="32" color="#475569"/>
          </>}
      </Flex>
      )}
    </Flex>
  );
}
