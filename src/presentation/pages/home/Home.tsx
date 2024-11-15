import React, { useEffect, useRef, useState } from 'react';
import { Message } from '@/modules/messages/domain/Message';
import { ROLES, User } from '@/modules/user/domain/User';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import { Input, Space } from 'antd';
import { MapContainer } from 'react-leaflet';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { HallazgoService, UserService, RutaService, MessageService, RutaRecordService } from '@/services';
import { DrawersEnum, SearchBarText, useDrawerStore } from '@/stores/drawer.store';
import HallazgoDrawer from '@/presentation/components/hallazgos/HallazgoDrawer';
import MessageDrawer from '@/presentation/components/messages/MessageDrawer';
import RutaDrawer from '@/presentation/components/rutas/RutaDrawer';
import UserDrawer from '@/presentation/components/users/UserDrawer';
import { useResponsive } from '@/hooks/useResponsive';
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
import HallazgoFilters from '@/presentation/components/hallazgos/HallazgoFilters';
import { useHallazgoFiltersStore, filterLabelsEnum } from '@/stores/hallazgofilters.store';
import { useMapStore } from '@/stores/map.store';
import MapEvents from '@/presentation/components/map/MapEvents';
import ErrorBoundary from '@/presentation/components/ErrorBoundary';
import { isUserRoleAdmin, isUserRoleOficina, isUserRoleTerreno } from '@/presentation/utils/role.utils';
import UserFilters from '@/presentation/components/users/UserFilters';
import { snackbar } from '@/shared/utils/snackbarManager';

const { Search } = Input;

const Home: React.FC = () => {
  //console.log("Home");
  const authUser = useAuthStore.getState().authUser as User;
  if (!authUser) {
    return null;
  }

  const { lg } = useResponsive();
  const mapRef = useRef(null);

  const {
    openDrawers,
    searchBarState,
    setOpenDrawer
  } = useDrawerStore();

  const { setOptionsUsers, filters } = useHallazgoFiltersStore();

  const [allHallazgos, setAllHallazgos] = useState<Hallazgo[]>([]);
  const [filteredHallazgos, setFilteredHallazgos] = useState<Hallazgo[]>([]);
  const [filteredRutas, setFilteredRutas] = useState<Ruta[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [filteredRutaRecords, setFilteredRutaRecords] = useState<RutaRecord[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  const { currentCenterZoom } = useMapStore();

  const { setHallazgoQty, setMessageQty } = useCountStore();

  const applyFilters = () => {
    let result = allHallazgos;

    if (filters.user !== filterLabelsEnum.AllUsers) {
      result = result.filter(hallazgo => hallazgo.id_responsable === filters.user);
    }

    if (filters.gravedad !== filterLabelsEnum.AllGravedad) {
      result = result.filter(hallazgo => hallazgo.gravedad === filters.gravedad);
    }

    if (filters.aspectoFiscalizacion !== filterLabelsEnum.AllAspectosFiscalizacion) {
      result = result.filter(hallazgo => hallazgo.aspecto_fiscalizacion === filters.aspectoFiscalizacion);
    }

    if (filters.estadoGestion !== filterLabelsEnum.AllEstadoGestion) {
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
  
  const handleSearch = (value: string) => {
    const searchMap = {
      [DrawersEnum.Hallazgo]: () => setFilteredHallazgos(allHallazgos.filter(h => 
        [h.nombre, h.aspecto_fiscalizacion, h.estado_gestion, h.gravedad].some(field => 
          field.toLowerCase().includes(value.toLowerCase())
        )
      )),
      [DrawersEnum.Ruta]: () => setFilteredRutas(filteredRutas.filter(r => 
        [r.nombre].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [DrawersEnum.RutaRecord]: () => setFilteredRutaRecords(filteredRutaRecords.filter(r => 
        [r.fecha_limite, r.fecha_asignacion, r.ruta_status].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [DrawersEnum.Mensaje]: () => setFilteredMessages(filteredMessages.filter(m => 
        [m.title, m.content, m.tag].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
      [DrawersEnum.Usuario]: () => setFilteredUsers(allUsers.filter(u => 
        [u.nombre, u.email].some(field => field.toLowerCase().includes(value.toLowerCase()))
      )),
    };

    searchMap[searchBarState.key as keyof typeof searchMap]?.();
  };

  const handleDrawerOpen = () => {
    const drawerName: DrawersEnum = searchBarState.key;
    if (drawerName) {
      setOpenDrawer(drawerName, true);
    }
  };

  const handleSearchClick = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    handleDrawerOpen();
  };

  // Funciones auxiliares
  const fetchHallazgos = async () => {
    let fetchedHallazgos: Hallazgo[];

    if (isUserRoleTerreno({ user: authUser })) {
      const rawFetchedHallazgos = await Promise.all(
        authUser.id_rutas.map(HallazgoService.getByRuta)
      );
      fetchedHallazgos = rawFetchedHallazgos.flat();
    } else {
      fetchedHallazgos = await HallazgoService.getAll();
    }

    setAllHallazgos(fetchedHallazgos);
    setFilteredHallazgos(fetchedHallazgos);
    setHallazgoQty(fetchedHallazgos.length);
  };

  const fetchUsuarios = async () => {
    const fetchedUsuarios = await UserService.getAll();
    if(fetchedUsuarios) {
      const usersToSet = filterUsersByRole(fetchedUsuarios);
      setAllUsers(usersToSet);
      setFilteredUsers(usersToSet);
      const optionsUsers = createUserOptions(usersToSet);
      setOptionsUsers(optionsUsers);
    }
  };

  const fetchMessages = async () => {
    const fetchedMessages = await MessageService.getByUserId(authUser.id);
    if(fetchedMessages) {
    setFilteredMessages(fetchedMessages);
      setMessageQty(fetchedMessages.length);
    }
  };

  const fetchRutas = async () => {
    const fetchedRutas = await RutaService.getAll();
    if(fetchedRutas) {
      const filteredRutas = isUserRoleTerreno({ user: authUser })
        ? fetchedRutas.filter(ruta => authUser.id_rutas.includes(ruta.id))
        : fetchedRutas;
      setFilteredRutas(filteredRutas);
    }
  };

  const fetchRutaRecords = async () => {
    const fetchedRutaRecords = await RutaRecordService.getByUserId(authUser.id);
    setFilteredRutaRecords(fetchedRutaRecords || []);
  };

  // Funciones de utilidad
  const filterUsersByRole = (users: User[]): User[] => {
    if (isUserRoleOficina({ user: authUser })) {
      return users.filter(usuario => usuario.roles.includes(ROLES.Terreno));
    } else if (isUserRoleTerreno({ user: authUser })) {
      return users.filter(usuario => usuario.id === authUser.id);
    } else if (isUserRoleAdmin({ user: authUser })) {
      return users;
    }
    return [];
  };

  const createUserOptions = (users: User[]): DefaultOptionType[] => {
    const options = users.map(user => ({
      value: user.id,
      label: user.nombre
    }));
    options.unshift({ value: filterLabelsEnum.AllUsers, label: filterLabelsEnum.AllUsers });
    return options;
  };

  useEffect(() => {
    const fetchData = async () => {
      const fetchFunctions = [
        { name: 'hallazgos', func: fetchHallazgos },
        { name: 'usuarios', func: fetchUsuarios },
        { name: 'mensajes', func: fetchMessages },
        { name: 'rutas', func: fetchRutas },
        { name: 'registros de ruta', func: fetchRutaRecords }
      ];

      for (const { name, func } of fetchFunctions) {
        try {
          await func();
        } catch (error: any) {
          console.error(`Error al cargar ${name}:`, error);
          snackbar.error(`Hubo un error al cargar ${name}.`);
        }
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, allHallazgos]);

  return (
    <section id="map-container" style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div id="search-container" style={{ zIndex: 1001, position: 'absolute', left: '24px', top: '1rem' }}>
        <Space direction={lg ? "horizontal" : "vertical"} size="middle" align='start'>
          <Space direction="horizontal" size="middle">
            <Search
              id="search-input"
              placeholder={searchBarState.text}
              onChange={(e) => handleSearch(e.target.value)}
              size="large"
              maxLength={100}
              onSearch={handleDrawerOpen}
              onClick={handleSearchClick}
              enterButton
            />
          </Space>
          {(openDrawers.hallazgo || (searchBarState.text === SearchBarText.Hallazgo)) && <HallazgoFilters />}
          {openDrawers.user && <UserFilters />}
        </Space>
      </div>
      <ErrorBoundary fallback={<div>Error al cargar el mapa</div>}>
      <MapContainer
        ref={mapRef}
        center={currentCenterZoom.center}
        zoom={currentCenterZoom.zoom}
        zoomControl={false}
        minZoom={4}
        attributionControl={false}
        maxZoom={18}
        //scrollWheelZoom={false}
        doubleClickZoom={false}
        className="leaflet-full"
        dragging={true}
        style={{ height: '100%' }}
      >
        <MapEvents />
        <MapContent
          filteredHallazgos={filteredHallazgos}
        />

        <HallazgoDrawer hallazgos={filteredHallazgos} />
        <RutaDrawer rutas={filteredRutas}/>
        <RutaRecordDrawer rutaRecords={filteredRutaRecords} />
        <MessageDrawer messages={filteredMessages} />
        <UserDrawer users={filteredUsers} />
        
        <HallazgoBottomDrawer />
        <RutaBottomDrawer />
        <RutaRecordBottomDrawer />
        <MessageBottomDrawer />
        <StaticticBottomDrawer />
        <UserBottomDrawer />
        
      </MapContainer>
      </ErrorBoundary>
    </section>
  );
};

export default Home;
