import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import HallazgoDrawer from '../HallazgoDrawer';
import { useDrawerStore } from '@/stores/drawer.store';
import { useAuthStore } from '@/stores/auth.store';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import HallazgosJSON from "@/data/hallazgos.json";
import { isUserRoleTerreno } from '@/presentation/utils/role.utils';

// Mock de los stores
vi.mock('@/stores/drawer.store', () => ({
  useDrawerStore: vi.fn(),
  DrawersEnum: { Hallazgo: 'hallazgo' },
}));

vi.mock('@/stores/auth.store', () => ({
  useAuthStore: vi.fn(),
}));

// Mock de la función de utilidad
vi.mock('@/presentation/utils/role.utils', () => ({
  isUserRoleTerreno: vi.fn(() => false),
}));

// Mock para HallazgoCard
vi.mock('../HallazgoCard', () => ({
  default: vi.fn(() => <div data-testid="mocked-hallazgo-card">Hallazgo Mockeado</div>),
}));

describe('HallazgoDrawer', () => {
  const mockToggleDrawer = vi.fn();
  const mockHallazgos: Hallazgo[] = HallazgosJSON as Hallazgo[];

  beforeEach(() => {
    (useDrawerStore as any).mockReturnValue({
      openDrawers: { hallazgo: true },
      toggleDrawer: mockToggleDrawer,
    });
    (useAuthStore as any).mockReturnValue({
      authUser: { role: 'admin' },
    });
  });

  describe('Pruebas unitarias', () => {
    it('renderiza correctamente el mensaje "No hay Hallazgos" cuando no hay hallazgos', () => {
      render(<HallazgoDrawer hallazgos={[]} />);
      expect(screen.getByText('No hay Hallazgos')).toBeInTheDocument();
    });

    it('renderiza correctamente el mensaje para usuario de terreno sin hallazgos', () => {
      (useAuthStore as any).mockReturnValue({
        authUser: { role: 'terreno' },
      });
      vi.mocked(isUserRoleTerreno).mockReturnValue(true);

      render(<HallazgoDrawer hallazgos={[]} />);
      expect(screen.getByText('No tiene Hallazgos asignados')).toBeInTheDocument();
    });
  });

  describe('Pruebas de integración', () => {
    it('renderiza correctamente con hallazgos', () => {
      render(<HallazgoDrawer hallazgos={mockHallazgos} />);
      expect(screen.getAllByTestId('mocked-hallazgo-card')).toHaveLength(mockHallazgos.length);
    });

    it('llama a toggleDrawer cuando se cierra el drawer', () => {
      render(<HallazgoDrawer hallazgos={mockHallazgos} />);
      const closeButton = screen.getByRole('button', { name: /close/i });
      closeButton.click();
      expect(mockToggleDrawer).toHaveBeenCalledWith('hallazgo');
    });
  });
});
