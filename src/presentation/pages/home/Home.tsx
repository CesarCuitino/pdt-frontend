import React, { useEffect, useRef, useState } from 'react';
import { Message } from '@/modules/messages/domain/Message';
import { ROLES, User } from '@/modules/user/domain/User';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import { Button, DatePickerProps, Flex, Input, Space, Select, DatePicker, Segmented } from 'antd';
import { MapContainer } from 'react-leaflet';
import { useGeolocated } from 'react-geolocated';
import { Hallazgo, EstadoGestionEnum, AspectosFiscalizacionEnum, GravedadEnum } from '@/modules/hallazgo/domain/Hallazgo';
import { HallazgoService, UserService, RutaService, MessageService, RutaRecordService } from '@/services';
import { SearchBarText, useDrawerStore } from '@/stores/drawer.store';
import HallazgoDrawer from '@/presentation/components/hallazgos/HallazgoDrawer';
import MessageDrawer from '@/presentation/components/messages/MessageDrawer';
import RutaDrawer from '@/presentation/components/rutas/RutaDrawer';
import UserDrawer from '@/presentation/components/users/UserDrawer';
import { useResponsive } from '@/hooks/useResponsive';
import { FiSliders } from 'react-icons/fi';
import { DefaultOptionType } from 'antd/es/select';
import MapContent from '@/presentation/components/MapContent';
import HallazgoBottomDrawer from '@/presentation/components/hallazgos/HallazgoBottomDrawer';
import RutaBottomDrawer from '@/presentation/components/rutas/RutaBottomDrawer';
import RutaRecordDrawer from '@/presentation/components/rutas_records/RutaRecordDrawer';
import UserBottomDrawer from '@/presentation/components/users/UserBottomDrawer';
import MessageBottomDrawer from '@/presentation/components/messages/MessageBottomDrawer';
import StaticticBottomDrawer from '@/presentation/components/statistics/StaticticBottomDrawer';
import { useAuthStore } from '@/stores/auth.store';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';
import RutaRecordBottomDrawer from '@/presentation/components/rutas_records/RutaRecordBottomDrawer';
import { useCountStore } from '@/stores/count.store';

const { Search } = Input;

interface Filters {
  userId: number;
  gravedad: string;
  aspectoFiscalizacion: string;
  estadoGestion: string;
  fechaLimite: string | null;
}

const Home: React.FC = () => {
  const authUser = useAuthStore.getState().authUser as User;
  if (!authUser) {
    return null;
  }
  const { coords } = useGeolocated({
    positionOptions: { enableHighAccuracy: false },
    userDecisionTimeout: 5000,
  });
  const { lg, xl } = useResponsive();
  const mapRef = useRef(null);

  const authUserGeolocation = {
    latitude: coords ? coords.latitude : -36.8216493,
    longitude: coords ? coords.longitude : -73.05106,
  };

  const { currentBottomUser } = useDrawerStore()

  const [allHallazgos, setAllHallazgos] = useState<Hallazgo[]>([]);
  const [filteredHallazgos, setFilteredHallazgos] = useState<Hallazgo[]>([]);
  const [filteredRutas, setFilteredRutas] = useState<Ruta[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [filteredRutaRecords, setFilteredRutaRecords] = useState<RutaRecord[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  const [optionsUsers, setOptionsUsers] = useState<DefaultOptionType[]>([{ value: '0', label: 'Usuario (todos)' }]);
  const { searchBarState, setOpenMarkersDrawer, setOpenMessagesDrawer, setOpenRutasDrawer, setOpenUsersDrawer, openMarkersDrawer, openUsersDrawer, setOpenRutaRecordsDrawer } = useDrawerStore();
  const { setHallazgoQty, setMessageQty } = useCountStore();

  const [filters, setFilters] = useState<Filters>({
    userId: 0,
    gravedad: 'Gravedad (todos)',
    aspectoFiscalizacion: 'Aspecto fiscalización (todos)',
    estadoGestion: 'Estado (todos)',
    fechaLimite: null,
  });

  const optionsEstado: DefaultOptionType[] = [
    { value: "Estado (todos)", label: "Estado (todos)" },
    ...Object.values(EstadoGestionEnum).map(estado => ({
      value: estado,
      label: estado
    }))
  ];
  const optionsAspectosFiscalizacion: DefaultOptionType[] = [
    { value: "Aspecto fiscalización (todos)", label: "Aspecto fiscalización (todos)" },
    ...Object.values(AspectosFiscalizacionEnum).map(aspecto => ({
      value: aspecto,
      label: aspecto
    }))
  ];
  const optionsGravedad: DefaultOptionType[] = [
    { value: "Gravedad (todos)", label: "Gravedad (todos)" },
    ...Object.values(GravedadEnum).map(gravedad => ({
      value: gravedad,
      label: gravedad
    }))
  ];

  useEffect(() => {
    const fetchHallazgos = async () => {
      try {
        if(authUser?.roles?.includes(ROLES.Terreno)) {
          const rawFetchedHallazgos = await Promise.all(
              authUser.id_rutas.map(async (rutaId) => {
              return await HallazgoService.getByRuta(rutaId);
            })
          );
          const fetchedHallazgos = rawFetchedHallazgos.flat();
          setAllHallazgos(fetchedHallazgos);
          setFilteredHallazgos(fetchedHallazgos);
          setHallazgoQty(fetchedHallazgos.length);
        } else {
          const fetchedHallazgos = await HallazgoService.getAll();
          setAllHallazgos(fetchedHallazgos);
          setFilteredHallazgos(fetchedHallazgos);
        }
      } catch (error: any) {
        alert(error.message);
      }
    };
    const fetchUsuarios = async () => {
      try {
        const fetchedUsuarios = await UserService.getAll();
        if(authUser.roles.includes(ROLES.Oficina)) {
          const usersTerreno = fetchedUsuarios.filter(usuario => usuario.roles.includes(ROLES.Terreno));
          console.log("usersTerreno", usersTerreno);
          setAllUsers(usersTerreno);
          setFilteredUsers(usersTerreno);
          const optionsUsers: DefaultOptionType[] = usersTerreno.map(user => ({
            value: user.id,
            label: user.nombre
          }));
          optionsUsers.unshift({ value: 0, label: 'Usuario (todos)' });
          setOptionsUsers(optionsUsers);
        } else if(authUser.roles.includes(ROLES.Admin)) {
          setAllUsers(fetchedUsuarios);
          setFilteredUsers(fetchedUsuarios); 
          const optionsUsers: DefaultOptionType[] = fetchedUsuarios.map(user => ({
            value: user.id,
            label: user.nombre
          }));
          optionsUsers.unshift({ value: 0, label: 'Usuario (todos)' });
          setOptionsUsers(optionsUsers);
        } else {
          setAllUsers([]);
          setFilteredUsers([]);
        }
        
      } catch (error: any) {
        alert('Error al obtener usuarios: ' + error.message);
      }
    };
    const fetchMessages = async () => {
      try {
        const fetchedMessages = await MessageService.getByUserId(authUser.id);
        setFilteredMessages(fetchedMessages);
        setMessageQty(fetchedMessages.length)
      } catch (error: any) {
        alert('Error al obtener mensajes: ' + error.message);
      }
    };
    const fetchRutas = async () => {
      try {
        const fetchedRutas = await RutaService.getAll();
        setFilteredRutas(fetchedRutas);
      } catch (error: any) {
        alert('Error al obtener rutas: ' + error.message);
      }
    };
    const fetchRutaRecords = async () => {
      try {
        const fetchedRutaRecords = await RutaRecordService.getByUserId(authUser.id);
        //console.log("fetchedRutaRecords", fetchedRutaRecords, authUser.id);
        setFilteredRutaRecords(fetchedRutaRecords || []);
      } catch (error: any) {
        alert('Error al obtener registros de ruta: ' + error.message);
      }
    };

    fetchHallazgos();
    fetchUsuarios();
    fetchMessages();
    fetchRutas();
    fetchRutaRecords();
  }, [openUsersDrawer]);

  useEffect(() => {
    applyFilters();
  }, [filters, allHallazgos]);

  const applyFilters = () => {
    let result = allHallazgos;

    if (filters.userId !== 0) {
      result = result.filter(hallazgo => hallazgo.id_responsable === filters.userId);
    }

    if (filters.gravedad !== 'Gravedad (todos)') {
      result = result.filter(hallazgo => hallazgo.gravedad === filters.gravedad);
    }

    if (filters.aspectoFiscalizacion !== 'Aspecto fiscalización (todos)') {
      result = result.filter(hallazgo => hallazgo.aspecto_fiscalizacion === filters.aspectoFiscalizacion);
    }

    if (filters.estadoGestion !== 'Estado (todos)') {
      result = result.filter(hallazgo => hallazgo.estado_gestion === filters.estadoGestion);
    }

    if (filters.fechaLimite) {
      result = result.filter(hallazgo => {
        const hallazgoDate = new Date(hallazgo.fecha_limite as string);
        const filterDate = new Date(filters.fechaLimite as string);
        return hallazgoDate <= filterDate;
      });
    }

    setFilteredHallazgos(result);
  };
  const onDateChange: DatePickerProps['onChange'] = (_date, dateString) => {
    setFilters(prev => ({ 
      ...prev, 
      fechaLimite: Array.isArray(dateString) ? dateString[0] : dateString || null
    }));
  };

  const [showFiltersHallazgo, setShowFiltersHallazgo] = useState(false);
  const [showFiltersUser, setShowFiltersUser] = useState(false);

  const toggleFiltersHallazgo = () => {
    setShowFiltersHallazgo(prev => !prev);
  };

  const toggleFiltersUser = () => {
    setShowFiltersUser(prev => !prev);
  };

  const onChangeUser = (value: number) => {
    setFilters(prev => ({ ...prev, userId: value }));
  };
  
  const onChangeGravedad = (value: string) => {
    setFilters(prev => ({ ...prev, gravedad: value }));
  };

  const onChangeAspectosFiscalizacion = (value: string) => {
    setFilters(prev => ({ ...prev, aspectoFiscalizacion: value }));
  };

  const onChangeEstado = (value: string) => {
    setFilters(prev => ({ ...prev, estadoGestion: value }));
  };

  const handleSearch = (value: string) => {
    const searchMap = {
      [SearchBarText.Hallazgo]: () => setFilteredHallazgos(allHallazgos.filter(h => 
        [h.nombre, h.aspecto_fiscalizacion, h.estado_gestion, h.gravedad].some(field => 
          field.toLowerCase().includes(value.toLowerCase())
        )
      )),
      [SearchBarText.Ruta]: () => setFilteredRutas(filteredRutas.filter(r => 
        [r.nombre].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [SearchBarText.RutaRecord]: () => setFilteredRutaRecords(filteredRutaRecords.filter(r => 
        [r.fecha_limite, r.fecha_asignacion, r.ruta_status].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [SearchBarText.Mensaje]: () => setFilteredMessages(filteredMessages.filter(m => 
        [m.title, m.content, m.tag].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [SearchBarText.Usuario]: () => setFilteredUsers(allUsers.filter(u => 
        [u.nombre, u.email].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
    };

    searchMap[searchBarState.text as SearchBarText]?.();
  };

  const handleDrawerOpen = () => {
    const drawerMap = {
      [SearchBarText.Hallazgo]: setOpenMarkersDrawer,
      [SearchBarText.Ruta]: setOpenRutasDrawer,
      [SearchBarText.RutaRecord]: setOpenRutaRecordsDrawer,
      [SearchBarText.Mensaje]: setOpenMessagesDrawer,
      [SearchBarText.Usuario]: setOpenUsersDrawer,
    };

    drawerMap[searchBarState.text as SearchBarText]?.(true);
  };

  return (
    <section id="map-container" style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div style={{ zIndex: 1001, position: 'absolute', left: '24px', top: '1rem' }}>
        <Space direction={lg ? "horizontal" : "vertical"} size="middle" align='start'>
          <Space direction="horizontal" size="middle">
            <Search
              placeholder={searchBarState.text}
              onChange={(e) => handleSearch(e.target.value)}
              size="large"
              maxLength={100}
              onClick={handleDrawerOpen}
              enterButton
            />
          </Space>
          {(openMarkersDrawer || (searchBarState.text === SearchBarText.Hallazgo)) && (
          <Flex vertical={xl ? false : true} gap="middle">
            <Button
              size="large"
              type="primary"
              icon={<FiSliders />}
              onClick={toggleFiltersHallazgo}
            />
            <Flex id="filters" vertical={xl ? false : true} gap="middle" style={{ 
              paddingRight: "24px",
              opacity: showFiltersHallazgo ? 1 : 0,
              visibility: showFiltersHallazgo ? 'visible' : 'hidden',
              height: showFiltersHallazgo ? 'auto' : 0,
              width: showFiltersHallazgo ? 'auto' : 0,
              overflow: 'hidden',
              transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out, height 0.3s ease-in-out'
            }}>
              {(authUser.roles.includes(ROLES.Admin) || authUser.roles.includes(ROLES.Oficina)) && (
              <Select
                showSearch
                size="large"
                placeholder="Usuarios"
                optionFilterProp="label"
                options={optionsUsers}
                value={filters.userId}
                onChange={onChangeUser}
              />
              )}
              <Select
                showSearch
                size="large"
                placeholder="Gravedad"
                optionFilterProp="value"
                options={optionsGravedad}
                value={filters.gravedad}
                onChange={onChangeGravedad}
              />
              <Select
                showSearch
                size="large"
                placeholder="Aspecto fiscalización"
                optionFilterProp="label"
                options={optionsAspectosFiscalizacion}
                value={filters.aspectoFiscalizacion}
                onChange={onChangeAspectosFiscalizacion}
              />
              <Select
                showSearch
                size="large"
                placeholder="Estado"
                optionFilterProp="label"
                options={optionsEstado}
                value={filters.estadoGestion}
                onChange={onChangeEstado}
              />
              <DatePicker placeholder="Fecha límite" size="large" onChange={onDateChange} />
            </Flex>
          </Flex>)}
          {openUsersDrawer && (
          <Flex vertical={xl ? false : true} gap="middle">
            <Button
              size="large"
              type="primary"
              icon={<FiSliders />}
              onClick={toggleFiltersUser}
            />
            <Flex id="filtersUsuario" vertical={xl ? false : true} gap="middle" style={{ 
              paddingRight: "24px",
              opacity: showFiltersUser ? 1 : 0,
              visibility: showFiltersUser ? 'visible' : 'hidden',
              height: showFiltersUser ? 'auto' : 0,
              width: showFiltersUser ? 'auto' : 0,
              overflow: 'hidden',
              transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out, height 0.3s ease-in-out'
            }}>
              <Segmented<string>
                options={['Conectado', 'No Conectado', 'En Ruta', 'En Gestión']}
                size="large"
                onChange={(value:string) => {
                  console.log(value); // string
                }}
              />
            </Flex>
          </Flex>)}
        </Space>
      </div>
      <MapContainer
        ref={mapRef}
        center={[authUserGeolocation.latitude, authUserGeolocation.longitude]}
        zoom={13}
        zoomControl={false}
        //scrollWheelZoom={false}
        doubleClickZoom={false}
        className="leaflet-full"
        dragging={true}
        style={{ height: '100%' }}
      >
        <MapContent
          authUserGeolocation={authUserGeolocation}
          filteredHallazgos={filteredHallazgos}
          setFilteredHallazgos={setFilteredHallazgos}
        />

        <HallazgoDrawer hallazgos={filteredHallazgos} />
        <RutaDrawer rutas={filteredRutas}/>
        <RutaRecordDrawer rutaRecords={filteredRutaRecords} />
        <MessageDrawer messages={filteredMessages} />
        <UserDrawer users={filteredUsers}/>
        
        <HallazgoBottomDrawer />
        <RutaBottomDrawer />
        <RutaRecordBottomDrawer />
        <MessageBottomDrawer />
        <StaticticBottomDrawer />
        {currentBottomUser.user && <UserBottomDrawer />}
        
      </MapContainer>
    </section>
  );
};

export default Home;