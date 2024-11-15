import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import HallazgoCard from '../HallazgoCard';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import HallazgosJSON from "@/data/hallazgos.json";

// Mock del componente HallazgoCardContent
vi.mock('../HallazgoCardContent', () => ({
  default: vi.fn(() => <div data-testid="hallazgo-card-content">Contenido del hallazgo</div>)
}));

describe('HallazgoCard', () => {
  const mockHallazgo = HallazgosJSON[0] as Hallazgo;

  it('renderiza correctamente', () => {
    render(<HallazgoCard hallazgo={mockHallazgo} />);
    
    expect(screen.getByTestId('hallazgo-card')).toBeInTheDocument();
  });

});
