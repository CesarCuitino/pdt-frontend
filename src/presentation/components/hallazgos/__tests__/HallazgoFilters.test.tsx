import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HallazgoFilters from '../HallazgoFilters';
import { useHallazgoFiltersStore } from '@/stores/hallazgofilters.store';

// Mock del hook useHallazgoFiltersStore
vi.mock('@/stores/hallazgofilters.store', () => ({
  useHallazgoFiltersStore: vi.fn(),
  filterType: {
    user: 'user',
    gravedad: 'gravedad',
    aspectoFiscalizacion: 'aspectoFiscalizacion',
    estadoGestion: 'estadoGestion',
    fechaLimite: 'fechaLimite'
  }
}));

// Mock del hook useResponsive
vi.mock('@/hooks/useResponsive', () => ({
  useResponsive: vi.fn(() => ({ xl: true }))
}));

describe('HallazgoFilters', () => {
  beforeEach(() => {
    // Configurar el mock de useHallazgoFiltersStore antes de cada prueba
    (useHallazgoFiltersStore as any).mockReturnValue({
      filters: {},
      optionsUsers: [{ value: 'user1', label: 'Usuario 1' }],
      optionsGravedad: [{ value: 'grave', label: 'Grave' }],
      optionsAspectosFiscalizacion: [{ value: 'aspecto1', label: 'Aspecto 1' }],
      optionsEstado: [{ value: 'estado1', label: 'Estado 1' }],
      setFilter: vi.fn()
    });
  });

  describe('Pruebas unitarias', () => {
    it('renderiza correctamente', () => {
      render(<HallazgoFilters />);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('muestra los filtros al hacer clic en el botón', async () => {
      render(<HallazgoFilters />);
      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);
      
      expect(screen.getByTestId('hallazgo-filters')).toBeVisible();
    });
  });

  describe('Pruebas de integración', () => {
    it('llama a setFilter cuando se selecciona un usuario', async () => {
      const { setFilter } = useHallazgoFiltersStore();
      render(<HallazgoFilters />);
      
      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);
      
      const userSelect = screen.getByTestId('hallazgo-filters-user');
      const input = userSelect.querySelector('input');
      await userEvent.click(input as Element);
      await waitFor(() => screen.getByText('Usuario 1'));

      fireEvent.click(screen.getByText('Usuario 1'));
      
      expect(setFilter).toHaveBeenCalledWith('user', 'user1');
    });

    it('llama a setFilter cuando se selecciona una gravedad', async () => {
      const { setFilter } = useHallazgoFiltersStore();
      render(<HallazgoFilters />);

      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);

      const gravedadSelect = screen.getByTestId('hallazgo-filters-gravedad');
      const input = gravedadSelect.querySelector('input');
      await userEvent.click(input as Element);
      await waitFor(() => screen.getByText('Grave'));

      fireEvent.click(screen.getByText('Grave'));

      expect(setFilter).toHaveBeenCalledWith('gravedad', 'grave');
    });

    it('llama a setFilter cuando se selecciona un aspecto de fiscalización', async () => {
      const { setFilter } = useHallazgoFiltersStore();
      render(<HallazgoFilters />);

      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);

      const aspectoFiscalizacionSelect = screen.getByTestId('hallazgo-filters-aspectoFiscalizacion');
      const input = aspectoFiscalizacionSelect.querySelector('input');
      await userEvent.click(input as Element);
      await waitFor(() => screen.getByText('Aspecto 1'));

      fireEvent.click(screen.getByText('Aspecto 1'));

      expect(setFilter).toHaveBeenCalledWith('aspectoFiscalizacion', 'aspecto1');
    });

    it('llama a setFilter cuando se selecciona un estado de gestión', async () => {
      const { setFilter } = useHallazgoFiltersStore();
      render(<HallazgoFilters />);

      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);

      const estadoGestionSelect = screen.getByTestId('hallazgo-filters-estadoGestion');
      const input = estadoGestionSelect.querySelector('input');
      await userEvent.click(input as Element);
      await waitFor(() => screen.getByText('Estado 1'));

      fireEvent.click(screen.getByText('Estado 1'));

      expect(setFilter).toHaveBeenCalledWith('estadoGestion', 'estado1');
    });

    it('llama a setFilter cuando se selecciona una fecha límite', async () => {
      const { setFilter } = useHallazgoFiltersStore();
      render(<HallazgoFilters />);
      
      const toggleButton = screen.getByRole('button');
      await userEvent.click(toggleButton);
      
      const datePicker = screen.getByTestId('hallazgo-filters-fechaLimite');
      await userEvent.click(datePicker as Element);
      await waitFor(() => screen.getByText('Hoy'));

      fireEvent.click(screen.getByText('Hoy'));

      // fecha actual
      const fechaActual = new Date().toISOString().split('T')[0];
      
      expect(setFilter).toHaveBeenCalledWith('fechaLimite', fechaActual);
    });
  });
});
