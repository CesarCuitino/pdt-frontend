import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CustomDrawerLeft from '../CustomDrawerLeft';
import { useResponsive } from '@/hooks/useResponsive';

// Mock del hook useResponsive
vi.mock('@/hooks/useResponsive', () => ({
  useResponsive: vi.fn()
}));

describe('CustomDrawerLeft', () => {
  const mockOnClose = vi.fn();
  const testId = 'test-drawer';

  beforeEach(() => {
    vi.mocked(useResponsive as any).mockReturnValue({ lg: true });
  });

  it('renderiza correctamente cuando está abierto', () => {
    render(
      <CustomDrawerLeft id={testId} open={true} onClose={mockOnClose}>
        <div>Contenido del drawer</div>
      </CustomDrawerLeft>
    );

    expect(screen.getByText('Contenido del drawer')).toBeInTheDocument();
  });

  it('no renderiza el contenido cuando está cerrado', () => {
    render(
      <CustomDrawerLeft id={testId} open={false} onClose={mockOnClose}>
        <div>Contenido del drawer</div>
      </CustomDrawerLeft>
    );

    expect(screen.queryByText('Contenido del drawer')).not.toBeInTheDocument();
  });

  it('llama a onClose cuando se cierra el drawer', async () => {
    render(
      <CustomDrawerLeft id={testId} open={true} onClose={mockOnClose}>
        <div>Contenido del drawer</div>
      </CustomDrawerLeft>
    );

    const closeButton = screen.getByRole('button', { name: /close/i });
    await userEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  
});