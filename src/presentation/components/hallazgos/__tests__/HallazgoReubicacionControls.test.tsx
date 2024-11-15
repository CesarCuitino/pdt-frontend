import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HallazgoReubicacionControls from '../HallazgoReubicacionControls';

describe('HallazgoReubicacionControls', () => {
  // Pruebas unitarias
  describe('Pruebas unitarias', () => {
    it('debe mostrar las coordenadas formateadas correctamente', () => {
      render(
        <HallazgoReubicacionControls
          latitude={12.345678}
          longitude={-98.765432}
          isReubicacionActive={false}
          onReubicar={() => {}}
          onSaveGeolocation={() => {}}
        />
      );

      expect(screen.getByText('12.345678')).toBeInTheDocument();
      expect(screen.getByText('-98.765432')).toBeInTheDocument();
    });

    it('debe mostrar "0" cuando las coordenadas son undefined', () => {
      render(
        <HallazgoReubicacionControls
          isReubicacionActive={false}
          onReubicar={() => {}}
          onSaveGeolocation={() => {}}
        />
      );

      expect(screen.getAllByText('0')).toHaveLength(2);
    });

    it('debe mostrar "Reubicar" cuando isReubicacionActive es false', () => {
      render(
        <HallazgoReubicacionControls
          isReubicacionActive={false}
          onReubicar={() => {}}
          onSaveGeolocation={() => {}}
        />
      );

      expect(screen.getByText('Reubicar')).toBeInTheDocument();
      expect(screen.queryByText('Guardar')).not.toBeInTheDocument();
    });

    it('debe mostrar "Cancelar" y "Guardar" cuando isReubicacionActive es true', () => {
      render(
        <HallazgoReubicacionControls
          isReubicacionActive={true}
          onReubicar={() => {}}
          onSaveGeolocation={() => {}}
        />
      );

      expect(screen.getByText('Cancelar')).toBeInTheDocument();
      expect(screen.getByText('Guardar')).toBeInTheDocument();
    });
  });

  // Pruebas de integración
  describe('Pruebas de integración', () => {
    it('debe llamar onReubicar cuando se hace click en el botón de reubicar', async () => {
      const user = userEvent.setup();
      const onReubicar = vi.fn();
      
      render(
        <HallazgoReubicacionControls
          isReubicacionActive={false}
          onReubicar={onReubicar}
          onSaveGeolocation={() => {}}
        />
      );

      await user.click(screen.getByTestId('reubicar-button'));
      expect(onReubicar).toHaveBeenCalledTimes(1);
    });

    it('debe llamar onSaveGeolocation cuando se hace click en el botón de guardar', async () => {
      const user = userEvent.setup();
      const onSaveGeolocation = vi.fn();
      
      render(
        <HallazgoReubicacionControls
          isReubicacionActive={true}
          onReubicar={() => {}}
          onSaveGeolocation={onSaveGeolocation}
        />
      );

      await user.click(screen.getByTestId('guardar-button'));
      expect(onSaveGeolocation).toHaveBeenCalledTimes(1);
    });

    it('debe manejar una secuencia completa de reubicación', async () => {
      const user = userEvent.setup();
      const onReubicar = vi.fn();
      const onSaveGeolocation = vi.fn();
      
      const { rerender } = render(
        <HallazgoReubicacionControls
          latitude={12.345678}
          longitude={-98.765432}
          isReubicacionActive={false}
          onReubicar={onReubicar}
          onSaveGeolocation={onSaveGeolocation}
        />
      );

      // Click en Reubicar
      await user.click(screen.getByTestId('reubicar-button'));
      expect(onReubicar).toHaveBeenCalledTimes(1);

      // Simular cambio de estado
      rerender(
        <HallazgoReubicacionControls
          latitude={12.345678}
          longitude={-98.765432}
          isReubicacionActive={true}
          onReubicar={onReubicar}
          onSaveGeolocation={onSaveGeolocation}
        />
      );

      // Click en Guardar
      await user.click(screen.getByTestId('guardar-button'));
      expect(onSaveGeolocation).toHaveBeenCalledTimes(1);
    });
  });
});
