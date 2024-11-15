import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserResume from './UserResume';
import { User } from '@/modules/user/domain/User';
import { expect, vi, describe, it } from 'vitest';
import { isUserRoleTerreno } from '@/presentation/utils/role.utils';

// Mock del módulo role.utils
vi.mock('@/presentation/utils/role.utils', () => ({
  isUserRoleTerreno: vi.fn(),
}));

// Mock del componente UserStatus
vi.mock('./UserStatus', () => ({
  default: () => <div data-testid="user-status">Estado del usuario</div>,
}));

describe('UserResume', () => {
  const mockUserTerreno: User = {
    "id": "2",
    "nombre": "Lucho Terreno",
    "foto": "https://placehold.co/330x330",
    "apellido_paterno": "Ambiado",
    "apellido_materno": "",
    "rut": "14.345.678-9",
    "cargo": "Fiscalizador",
    "roles": [2001],
    "email": "terreno1@test.com",
    "active": true,
    "id_rutas": ["1"],
    "id_hallazgos": ["1","2"],
    "id_messages":["1","2"],
    "id_ruta_iniciada": "1",
    "id_hallazgo_gestion_iniciada": "1",
    "is_online": true
  };

  it('renderiza correctamente la información del usuario', () => {
    render(<UserResume user={mockUserTerreno} />);

    expect(screen.getByText('Lucho Terreno')).toBeInTheDocument();
    expect(screen.getByText('Info que se determine como útil')).toBeInTheDocument();
    expect(screen.getByRole('img')).toBeInTheDocument(); // Avatar
  });

  it('muestra el indicador de estado en línea correctamente', () => {
    render(<UserResume user={mockUserTerreno} />);

    const indicadorEnLinea = screen.getByTestId('online-indicator');
    expect(indicadorEnLinea).toBeInTheDocument();
    
    const badgeDot = indicadorEnLinea.querySelector('.ant-badge-dot');
    expect(badgeDot).toBeInTheDocument();
    expect(badgeDot?.tagName.toLowerCase()).toBe('sup');
  });

  it('renderiza UserStatus para usuarios de terreno', () => {
    vi.mocked(isUserRoleTerreno).mockReturnValue(true);

    render(<UserResume user={mockUserTerreno} />);

    expect(screen.getByTestId('user-status')).toBeInTheDocument();
  });

  it('no renderiza UserStatus para usuarios que no son de terreno', () => {
    vi.mocked(isUserRoleTerreno).mockReturnValue(false);

    render(<UserResume user={mockUserTerreno} />);

    expect(screen.queryByTestId('user-status')).not.toBeInTheDocument();
  });

  it('no renderiza nada si no se proporciona un usuario', () => {
    const { container } = render(<UserResume user={null as any} />);
    expect(container).toBeEmptyDOMElement();
  });
});
