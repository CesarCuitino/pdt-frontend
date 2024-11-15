import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import HallazgoResume from '../HallazgoResume';
import { Hallazgo, GravedadEnum, AspectosFiscalizacionEnum, EstadoGestionEnum } from '@/modules/hallazgo/domain/Hallazgo';
import { UserService } from '@/services';
import { useAuthStore } from '@/stores/auth.store';
import { isUserRoleAdminOrOficina } from "@/presentation/utils/role.utils";

// Mock de los módulos y servicios
vi.mock('@/services', () => ({
  UserService: {
    getById: vi.fn(),
  },
}));

vi.mock('@/stores/auth.store', () => ({
  useAuthStore: vi.fn(),
}));

vi.mock('@/presentation/utils/role.utils', () => ({
  isUserRoleAdminOrOficina: vi.fn(),
}));

// Añade este mock al principio del archivo, junto con los otros mocks
vi.mock('../../users/UserStatus', () => ({
  default: vi.fn(() => <div data-testid="mocked-user-status">Mocked UserStatus</div>)
}));

describe('HallazgoResume', () => {
  const mockHallazgo: Hallazgo = {
    id: "2",
    id_ruta: "1",
    id_ficha: "IU246623",
    ruta: {
        id: "1",
        nombre: "Ruta 5"
    },
    id_responsable: "2",
    macroubicacion: "Sector B",
    nombre: "Deslizamiento de tierra",
    tipo_elemento: "Terreno",
    km_inicio: "10.5",
    tipo_problema: "Deslizamiento",
    aspecto_fiscalizacion: AspectosFiscalizacionEnum.Drenaje,
    descripcion_problema: "Se reportó un deslizamiento en el km 10.5.",
    fecha_deteccion: "2024-08-12T00:00:00.000Z",
    fecha_limite: "2024-08-12T00:00:00.000Z",
    fecha_solucion: "2024-08-12T00:00:00.000Z",
    estado_gestion: EstadoGestionEnum.Cerrado,
    gravedad: GravedadEnum.Media,
    reportes: [],
    historial: [],
    geolocation: {
        latitude: -34.513161,
        longitude: -70.926955
    },
    marker: null
  };

  const mockUserTerreno = {
    id: "2",
    nombre: "Lucho Terreno",
    foto: "https://placehold.co/330x330",
    apellido_paterno: "Ambiado",
    apellido_materno: "",
    rut: "14.345.678-9",
    cargo: "Fiscalizador",
    roles: [2001],
    email: "terreno1@test.com",
    active: true,
    id_rutas: ["1"],
    id_hallazgos: ["1","2"],
    id_messages: ["1","2"],
    id_ruta_iniciada: "1",
    id_hallazgo_gestion_iniciada: "1",
    is_online: true
  };
/*
  const mockUserAdmin = {
    id: "1",
    nombre: "César Admin",
    foto: "https://placehold.co/330x330",
    apellido_paterno: "",
    apellido_materno: "",
    rut: "15.567.890-1",
    cargo: "Administrador",
    roles: [5150],
    email: "admin@test.com",
    active: false,
    id_rutas: [],
    id_hallazgos: [],
    id_messages: [],
    id_ruta_iniciada: null,
    id_hallazgo_gestion_iniciada: null,
    is_online: false
  };
*/
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(UserService.getById).mockResolvedValue(mockUserTerreno);
    vi.mocked(useAuthStore).mockReturnValue({ authUser: mockUserTerreno });
    vi.mocked(isUserRoleAdminOrOficina).mockReturnValue(false);
  });

  it('renderiza correctamente el resumen del hallazgo', async () => {
    await act(async () => {
      render(<HallazgoResume hallazgo={mockHallazgo} />);
    });

    expect(screen.getByText(mockHallazgo.gravedad)).toBeInTheDocument();
    expect(screen.getByText(mockHallazgo.ruta.nombre)).toBeInTheDocument();
    expect(screen.getByText(mockHallazgo.nombre)).toBeInTheDocument();
    expect(screen.getByText(mockHallazgo.aspecto_fiscalizacion)).toBeInTheDocument();
    expect(screen.getByText(mockHallazgo.estado_gestion)).toBeInTheDocument();
  });

  it('muestra el estado del usuario para roles admin u oficina', async () => {
    vi.mocked(isUserRoleAdminOrOficina).mockReturnValue(true);
    vi.mocked(UserService.getById).mockResolvedValue(mockUserTerreno);
    
    await act(async () => {
      render(<HallazgoResume hallazgo={mockHallazgo} />);
    });
    
    await screen.findByTestId("mocked-user-status");
    
    expect(screen.getByTestId("mocked-user-status")).toBeInTheDocument();
  });

  it('no muestra el estado del usuario para otros roles', async () => {
    vi.mocked(useAuthStore).mockReturnValue({ authUser: { roles: [2002] } });
    
    await act(async () => {
      render(<HallazgoResume hallazgo={mockHallazgo} />);
    });
    
    expect(screen.queryByTestId("user-status")).not.toBeInTheDocument();
  });
});
