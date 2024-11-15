import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HallazgoUploadModal from '../HallazgoUploadModal';
import fs from 'fs';
import path from 'path';

// Mock de los hooks personalizados
vi.mock('../hooks/useExcelValidator', () => ({
  useExcelValidator: () => ({
    validateExcelFile: vi.fn().mockResolvedValue(true)
  })
}));

const mockUseFileUpload = {
  processStatus: 'idle',
  uploadMessage: '',
  fileName: '',
  setFileName: vi.fn(),
  setProcessStatus: vi.fn(),
  setUploadMessage: vi.fn(),
  uploadFile: vi.fn().mockResolvedValue(true),
  resetState: vi.fn()
};

vi.mock('../hooks/useFileUpload', () => ({
  useFileUpload: () => mockUseFileUpload
}));

vi.mock('@/hooks/useResponsive', () => ({
  useResponsive: () => ({
    lg: true
  })
}));

describe('HallazgoUploadModal', () => {
  const mockProps = {
    showModal: true,
    handleModalOk: vi.fn(),
    handleModalCancel: vi.fn()
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Pruebas unitarias
  describe('Pruebas unitarias', () => {
    it('renderiza correctamente el modal con sus elementos básicos', () => {
      render(<HallazgoUploadModal {...mockProps} />);
      
      expect(screen.getByText('SUBIR EXCEL DE HALLAZGOS')).toBeInTheDocument();
      expect(screen.getByText(/Haga clic o arrastre el Excel/)).toBeInTheDocument();
      expect(screen.getByText(/El archivo debe contener las siguientes columnas/)).toBeInTheDocument();
    });

    it('los botones del modal tienen el comportamiento correcto', async() => {

      await act(async () => {
        render(<HallazgoUploadModal {...mockProps} />);
      });
      
      const okButton = screen.getByText('Guardar');
      const cancelButton = screen.getByText('Cancel');

      fireEvent.click(okButton);
      expect(mockProps.handleModalOk).toHaveBeenCalledTimes(1);

      fireEvent.click(cancelButton);
      expect(mockProps.handleModalCancel).toHaveBeenCalledTimes(1);
    });
  });

  // Pruebas de integración
  describe('Pruebas de integración', () => {
    it('maneja correctamente la carga de un archivo Excel válido', async () => {
      // Configurar el mock para simular una carga exitosa
      mockUseFileUpload.uploadFile.mockResolvedValueOnce(true);
      mockUseFileUpload.processStatus = 'success';
      
      await act(async () => {
        render(<HallazgoUploadModal {...mockProps} />);
      });

      const excelBuffer = fs.readFileSync(path.join(__dirname, '__fixtures__/test-hallazgos.xlsx'));
      const file = new File([excelBuffer], 'test-hallazgos.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const fileInput = document.querySelector('input[name="file"]') as HTMLInputElement;
      await userEvent.upload(fileInput, file);

      await waitFor(() => {
        // Verificar que se llamó a la función de subida
        expect(mockUseFileUpload.uploadFile).toHaveBeenCalledTimes(1);
        expect(mockUseFileUpload.uploadFile).toHaveBeenCalledWith(file);
        
        // Verificar el estado del proceso
        expect(screen.getByText('Éxito')).toBeInTheDocument();
        
      }, { timeout: 5000, interval: 100 });
    });

    it('muestra error cuando se intenta subir un archivo no válido', async () => {
      // Configurar el mock para simular una carga con error
      mockUseFileUpload.uploadFile.mockResolvedValueOnce(false);
      mockUseFileUpload.processStatus = 'error';
      mockUseFileUpload.uploadMessage = 'Error al cargar el archivo';

      await act(async () => {
        render(<HallazgoUploadModal {...mockProps} />);
      });

      const file = new File(['Archivo no valido'], 'test.txt', {
        type: 'text/plain'
      });

      const fileInput = document.querySelector('input[name="file"]') as HTMLInputElement;
      await userEvent.upload(fileInput, file);

      await waitFor(() => {
        // Verificar que NO se llamó a la función de subida
        expect(mockUseFileUpload.uploadFile).not.toHaveBeenCalled();
        
        // Verificar que se muestra el mensaje de error
        expect(screen.getByText('Error')).toBeInTheDocument();
        expect(screen.getByText(/Error al cargar el archivo/)).toBeInTheDocument();
      });
    });

    it('muestra mensaje durante carga', async () => {
      // Configurar el mock para simular una carga en proceso
      mockUseFileUpload.uploadFile.mockResolvedValueOnce(true);
      mockUseFileUpload.processStatus = 'uploading';

      await act(async () => {
        render(<HallazgoUploadModal {...mockProps} />);
      });

      const excelBuffer = fs.readFileSync(path.join(__dirname, '__fixtures__/test-hallazgos.xlsx'));
      const file = new File([excelBuffer], 'test-hallazgos.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const fileInput = document.querySelector('input[name="file"]') as HTMLInputElement;
      await userEvent.upload(fileInput, file);

      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(screen.getByText('Subiendo archivo')).toBeInTheDocument();
      });
    });
  });
});
