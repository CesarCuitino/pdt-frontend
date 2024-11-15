import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import HallazgoCardContent from '../HallazgoCardContent';
import { useAuthStore } from '@/stores/auth.store';
import { useHallazgoActions } from '../hooks/useHallazgoActions';
import HallazgosJSON from "@/data/hallazgos.json";
import UsuariosJSON from "@/data/usuarios.json";
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { User } from '@/modules/user/domain/User';

// Mock de los hooks y módulos necesarios
vi.mock('@/stores/auth.store');
vi.mock('../hooks/useHallazgoActions');
vi.mock('@/presentation/utils/role.utils', () => ({
  isUserTerrenoInGestion: vi.fn().mockReturnValue(true),
  isUserRoleAdminOrOficina: vi.fn().mockReturnValue(false)
}));

// Agrega este mock al principio del archivo, junto con los otros mocks
vi.mock('../HallazgoResume', () => ({
  default: vi.fn(() => <div data-testid="mocked-hallazgo-resume"></div>)
}));

describe('HallazgoCardContent', () => {
  const mockHallazgo = HallazgosJSON[0] as Hallazgo;
  const mockUserTerreno = UsuariosJSON[1] as User;

  const mockActions = {
    handleFichaClick: vi.fn(),
    handleMapClick: vi.fn(),
    handleIniciarGestion: vi.fn(),
  };

  beforeEach(() => {
    vi.mocked(useAuthStore).mockReturnValue({ authUser: mockUserTerreno } as any);
    vi.mocked(useHallazgoActions).mockReturnValue(mockActions);
  });

  it('renderiza correctamente con todos los botones', () => {
    render(<HallazgoCardContent hallazgo={mockHallazgo} />);

    expect(screen.getByTestId('mocked-hallazgo-resume')).toBeInTheDocument();
    expect(screen.getByText('Ficha')).toBeInTheDocument();
    expect(screen.getByText('Ver en mapa')).toBeInTheDocument();
    expect(screen.getByText('Iniciar Gestión')).toBeInTheDocument();
  });

  it('llama a handleFichaClick cuando se hace clic en el botón Ficha', () => {
    render(<HallazgoCardContent hallazgo={mockHallazgo} />);
    fireEvent.click(screen.getByText('Ficha'));
    expect(mockActions.handleFichaClick).toHaveBeenCalled();
  });

  it('llama a handleMapClick cuando se hace clic en el botón Ver en mapa', () => {
    render(<HallazgoCardContent hallazgo={mockHallazgo} />);
    fireEvent.click(screen.getByText('Ver en mapa'));
    expect(mockActions.handleMapClick).toHaveBeenCalled();
  });

  it('no muestra el botón Ver en mapa cuando showMapButton es false', () => {
    render(<HallazgoCardContent hallazgo={mockHallazgo} showMapButton={false} />);
    expect(screen.queryByText('Ver en mapa')).not.toBeInTheDocument();
  });

  it('muestra el botón Quitar en modo gestión', () => {
    const onRemove = vi.fn();
    render(<HallazgoCardContent hallazgo={mockHallazgo} modo_gestion={true} onRemove={onRemove} />);
    const quitarButton = screen.getByText('Quitar');
    expect(quitarButton).toBeInTheDocument();
    fireEvent.click(quitarButton);
    expect(onRemove).toHaveBeenCalledWith(mockHallazgo.id);
  });
/*
  it('muestra "Terminar Gestión" cuando la gestión está iniciada', () => {
    vi.mocked(useAuthStore).mockReturnValue({ authUser: { ...mockUserTerreno, id_hallazgo_gestion_iniciada: '1' } } as any);
    render(<HallazgoCardContent hallazgo={mockHallazgo} />);
    expect(screen.getByText('Terminar Gestión')).toBeInTheDocument();
  });*/
});
