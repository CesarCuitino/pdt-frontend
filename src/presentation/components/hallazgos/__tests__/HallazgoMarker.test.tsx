import { act, render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import HallazgoMarker from '../HallazgoMarker';
import { useMapStore } from '@/stores/map.store';
import HallazgosJSON from "@/data/hallazgos.json";
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';

// Mock de las dependencias
vi.mock('@/stores/map.store', () => ({
  useMapStore: vi.fn((selector) => selector({
    setMarkerRef: vi.fn(),
    isDraggingEnabled: (_id: string) => false,
  })),
}));

vi.mock('react-leaflet', async () => {
  const actual = await vi.importActual('react-leaflet');
  return {
    ...actual,
    Marker: vi.fn().mockImplementation(({ children }) => <div data-testid="marker">{children}</div>),
    Popup: vi.fn().mockImplementation(({ children }) => <div data-testid="popup">{children}</div>),
  };
});

// Mock del componente HallazgoCardContent
vi.mock('../HallazgoCardContent', () => ({
  default: vi.fn().mockImplementation(() => <div data-testid="hallazgo-card-content">Contenido del hallazgo</div>),
}));

// Datos de prueba
const mockHallazgo = HallazgosJSON[0] as Hallazgo;

describe('HallazgoMarker - Pruebas Unitarias', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useMapStore as any).mockImplementation((selector:any) => selector({
      setMarkerRef: vi.fn(),
      isDraggingEnabled: (_id: string) => false,
    }));
  });

  it('no renderiza nada cuando no se proporciona geolocation', () => {
    const hallazgoSinGeo = { ...mockHallazgo, geolocation: null };
    render(
        <HallazgoMarker hallazgo={hallazgoSinGeo} />
    );
    expect(screen.queryByTestId('marker')).toBeNull();
  });
});

describe('HallazgoMarker - Pruebas de Integración', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useMapStore as any).mockImplementation((selector:any) => selector({
      setMarkerRef: vi.fn(),
      isDraggingEnabled: (_id: string) => false,
    }));
  });

  it('renderiza correctamente cuando se proporciona geolocation', async () => {
    await act(async () => {
      render(<HallazgoMarker hallazgo={mockHallazgo} />);
    });
    expect(screen.getByTestId('marker')).toBeInTheDocument();
  });

  it('renderiza HallazgoCardContent dentro del Popup', () => {
    render(
        <HallazgoMarker hallazgo={mockHallazgo} />
    );
    expect(screen.getByTestId('hallazgo-card-content')).toBeInTheDocument();
  });
});
