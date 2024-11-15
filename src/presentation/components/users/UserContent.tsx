import { User } from "@/modules/user/domain/User";
import { useEffect, useState, type FC } from "react";
import UserResume from "@/presentation/components/users/UserResume";
import { Button, Divider, Flex, Form, Select, Typography } from "antd";
import { HallazgoService, RutaService, UserService } from "@/services";
import { Ruta } from "@/modules/ruta/domain/Ruta";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import HallazgoCard from "@/presentation/components/hallazgos/HallazgoCard";
import RutaCard from "../rutas/RutaCard";
import { useResponsive } from "@/hooks/useResponsive";
import { isUserRoleTerreno } from "@/presentation/utils/role.utils";

interface UserContentProps {
  user: User | null;
}

const { Title } = Typography;

const fetchUserRutas = async (user: User) => {
  const rutas = await Promise.all(
    user.id_rutas.map(async (rutaId) => {
      const ruta = await RutaService.getById(rutaId);
      return ruta;
    })
  );
  return rutas.filter(ruta => ruta !== null);
}

const fetchAllRutas = async () => {
  const rutas = await RutaService.getAll();
  return rutas;
}

const fetchUserHallazgos = async (user: User) => {
  const hallazgos = await Promise.all(
    user.id_hallazgos.map(async (hallazgoId) => {
      const hallazgo = await HallazgoService.getById(hallazgoId);
      return hallazgo;
    })
  );
  return hallazgos.filter(hallazgo => hallazgo !== null);
}

const fetchAllHallazgos = async () => {
  const hallazgos = await HallazgoService.getAll();
  return hallazgos;
}

const UserContent: FC<UserContentProps> = ({ user }) => {
  if (!user) return <></>;
  const [allRutas, setAllRutas] = useState<Ruta[]>([]);
  const [userRutas, setUserRutas] = useState<string[]>([]);
  const [allHallazgos, setAllHallazgos] = useState<Hallazgo[]>([]);
  const [userHallazgos, setUserHallazgos] = useState<string[]>([]);
  const [isOpenSelectHallazgos, setIsOpenSelectHallazgos] = useState<boolean>(false);
  const [isOpenSelectRutas, setIsOpenSelectRutas] = useState<boolean>(false);
  const [rutaSelected, setRutaSelected] = useState<Ruta | null>(null);
  const [hallazgoSelected, setHallazgoSelected] = useState<Hallazgo | null>(null);
  const toggleIsOpenSelectHallazgos = () => setIsOpenSelectHallazgos(!isOpenSelectHallazgos);
  const toggleIsOpenSelectRutas = () => setIsOpenSelectRutas(!isOpenSelectRutas);
  const {lg} = useResponsive();
  const updateUserRutas = async (rutaId:string) => {
    console.log("updateUserRutas", rutaId);
    const updatedUser = await UserService.update({...user,id_rutas:[...user.id_rutas, rutaId]});
    setUserRutas(updatedUser.id_rutas);
  }
  const updateUserHallazgos = async (hallazgoId:string) => {
    console.log("updateUserHallazgos", hallazgoId);
    const updatedUser = await UserService.update({...user,id_hallazgos:[...user.id_hallazgos, hallazgoId]});
    setUserHallazgos(updatedUser.id_hallazgos);
  }
  const removeUserRuta = async (rutaId:string) => {
    console.log("removeUserRuta", rutaId);
    const updatedUser = await UserService.update({...user,id_rutas:user.id_rutas.filter(id => id !== rutaId)});
    console.log("removeUserRuta", updatedUser);
    setUserRutas(updatedUser.id_rutas);
  }
  const removeUserHallazgo = async (hallazgoId:string) => {
    console.log("removeUserHallazgo", hallazgoId);
    const updatedUser = await UserService.update({...user,id_hallazgos:user.id_hallazgos.filter(id => id !== hallazgoId)});
    console.log("removeUserHallazgo", updatedUser);
    setUserHallazgos(updatedUser.id_hallazgos);
  }
  useEffect(() => {
    fetchAllRutas().then((rutas:Ruta[]) => {
      setAllRutas(rutas);
    });
    fetchUserRutas(user).then((rutas:Ruta[]) => {
      setUserRutas(rutas.map(ruta => ruta.id));
    });
    fetchAllHallazgos().then((hallazgos:Hallazgo[]) => setAllHallazgos(hallazgos));
    fetchUserHallazgos(user).then((hallazgos:Hallazgo[]) => setUserHallazgos(hallazgos.map(hallazgo => hallazgo.id)));
  }, [user]);
  return <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
    <UserResume user={user}/>
    <Divider />
    {isUserRoleTerreno({user:user}) && (
    <>
    <Form layout="vertical">
      <Flex gap={16}>
      <Form.Item label="Asignar Ruta" name="ruta" style={{width:"100%"}}>
        <Flex gap="middle"style={{width:"100%"}}>
        <Select showSearch 
        optionFilterProp="label" 
        onClick={()=>toggleIsOpenSelectRutas()} 
        open={isOpenSelectRutas} 
        placeholder="Seleccione una Ruta"
        options={allRutas.map(ruta => ({value:ruta.id, label:ruta.nombre}))}
        onChange={(value:string) => {
          const ruta = allRutas.find(ruta => ruta.id === value);
          setRutaSelected(ruta || null);
        }}
        />
        <Button type="primary" onClick={()=>updateUserRutas(rutaSelected?.id ?? "0")}>Asignar</Button>
        </Flex>
      </Form.Item>
      <Form.Item label="Asignar Hallazgo" name="hallazgo" style={{width:"100%"}}>
        <Flex gap="middle"style={{width:"100%"}}>
        <Select 
        showSearch 
        optionFilterProp="label" 
        onClick={()=>toggleIsOpenSelectHallazgos()} 
        open={isOpenSelectHallazgos} 
        placeholder="Seleccione un Hallazgo" 
        options={allHallazgos.map(hallazgo => ({value:hallazgo.id, label:hallazgo.nombre}))}
        onChange={(value:string) => {
          const hallazgo = allHallazgos.find(hallazgo => hallazgo.id === value);
          setHallazgoSelected(hallazgo || null);
        }}
        />
        <Button type="primary" onClick={()=>updateUserHallazgos(hallazgoSelected?.id ?? "0")}>Asignar</Button>
        </Flex>
      </Form.Item>
      </Flex>
    </Form>
    <Divider />
    <Title level={2}>Rutas asignadas</Title>
    <Flex gap={16} wrap>
    {allRutas.filter(ruta => userRutas.includes(ruta.id)).map(ruta => 
      <RutaCard key={ruta.id} ruta={ruta} modo_gestion={true} onRemove={removeUserRuta} />
    )}
    </Flex>
    <Divider />
    <Title level={2}>Hallazgos asignados</Title>
    <Flex gap={16} wrap>
    {allHallazgos.filter(hallazgo => userHallazgos.includes(hallazgo.id)).map(hallazgo => 
      <HallazgoCard key={hallazgo.id} hallazgo={hallazgo} modo_gestion={true} onRemove={removeUserHallazgo} />
    )}
    </Flex>
    </>
    )}
  </div>;
};

export default UserContent;
