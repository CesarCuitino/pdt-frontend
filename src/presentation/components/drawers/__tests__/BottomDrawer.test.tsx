// BottomDrawer.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import BottomDrawer from '../BottomDrawer'
import { useResponsive } from '@/hooks/useResponsive'

// Mock del hook useResponsive
vi.mock('@/hooks/useResponsive', () => ({
  useResponsive: vi.fn()
}))

// Mock de antd Drawer
vi.mock('antd', () => ({
  Drawer: ({ children, open, onClose, height, rootStyle, extra }: any) => (
    <div 
      data-testid="mock-drawer"
      data-open={open}
      data-height={height}
      style={rootStyle}
    >
      {extra && <div data-testid="drawer-extra">{extra}</div>}
      <button onClick={onClose} data-testid="close-button">Close</button>
      {children}
    </div>
  )
}))

describe('BottomDrawer - Comportamientos', () => {
  const defaultProps = {
    currentBottom: { isOpen: true, zIndex: 1000 },
    setCurrentBottom: vi.fn(),
    id: 'test-drawer'
  }

  beforeEach(() => {
    vi.clearAllMocks();
    (useResponsive as any).mockReturnValue({ lg: true });
  })

  describe('Interacción con el drawer', () => {
    it('debería cerrar el drawer y ejecutar las acciones correspondientes al hacer clic en cerrar', () => {
      const onCloseMock = vi.fn()
      const setHeightVariantMock = vi.fn()
      
      render(
        <BottomDrawer 
          {...defaultProps}
          onClose={onCloseMock}
          setHeightVariant={setHeightVariantMock}
        >
          <div>Contenido del drawer</div>
        </BottomDrawer>
      )

      fireEvent.click(screen.getByRole('button', { name: /close/i }))

      // Verificar el comportamiento esperado
      expect(onCloseMock).toHaveBeenCalled()
      expect(setHeightVariantMock).toHaveBeenCalledWith(0)
      expect(defaultProps.setCurrentBottom).toHaveBeenCalledWith({
        ...defaultProps.currentBottom,
        isOpen: false
      })
    })
  })

  describe('Contenido del drawer', () => {
    it('debería mostrar el contenido principal y extra cuando se proporcionan', () => {
      const extraContent = <div>Acciones adicionales</div>
      
      render(
        <BottomDrawer 
          {...defaultProps}
          extra={extraContent}
        >
          <div>Contenido principal</div>
        </BottomDrawer>
      )

      expect(screen.getByText('Contenido principal')).toBeVisible()
      expect(screen.getByText('Acciones adicionales')).toBeVisible()
    })
  })

  describe('Adaptabilidad responsive', () => {
    it('debería adaptarse correctamente según el tamaño de pantalla', () => {
      // Simular pantalla grande
      ;(useResponsive as any).mockReturnValue({ lg: true })
      
      const { rerender } = render(
        <BottomDrawer {...defaultProps}>
          <div>Contenido del drawer</div>
        </BottomDrawer>
      )

      const drawerDesktop = screen.getByTestId('mock-drawer')
      expect(drawerDesktop).toHaveStyle({ width: '870px' })

      // Simular pantalla pequeña
      ;(useResponsive as any).mockReturnValue({ lg: false })
      
      rerender(
        <BottomDrawer {...defaultProps}>
          <div>Contenido del drawer</div>
        </BottomDrawer>
      )

      const drawerMobile = screen.getByTestId('mock-drawer')
      expect(drawerMobile).toHaveStyle({ width: '100%' })
    })
  })
})
