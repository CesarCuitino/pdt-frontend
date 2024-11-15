import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useExcelValidator } from '../useExcelValidator';
import { REQUIRED_COLUMNS } from '../../HallazgoUploadModal';
import fs from 'fs';
import path from 'path';

describe('useExcelValidator', () => {
  let mockFile: File;
  let validExcelBuffer: Buffer;
  let invalidExcelBuffer: Buffer;

  beforeEach(() => {
    vi.clearAllMocks();
    
    // Cargar los archivos de fixtures
    validExcelBuffer = fs.readFileSync(path.join(__dirname, '../../__tests__/__fixtures__/test-hallazgos.xlsx'));
    invalidExcelBuffer = fs.readFileSync(path.join(__dirname, '../../__tests__/__fixtures__/test-hallazgos-error.xlsx'));
    
    // Mock de FileReader más flexible
    const MockFileReader = vi.fn().mockImplementation(() => ({
      onload: null,
      onerror: null,
      readAsArrayBuffer: function(file: Blob) {
        if (this.onload && file instanceof File) {
          // Determinar qué buffer usar basado en el nombre del archivo
          const buffer = file.name.includes('invalid') ? invalidExcelBuffer : validExcelBuffer;
          this.onload({ target: { result: buffer } });
        }
      }
    }));

    Object.defineProperties(MockFileReader, {
      EMPTY: { value: 0 },
      LOADING: { value: 1 },
      DONE: { value: 2 }
    });
    
    global.FileReader = MockFileReader as unknown as typeof FileReader;
  });

  describe('Pruebas Unitarias', () => {
    it('debería validar correctamente un archivo con todas las columnas requeridas', async () => {
      const validFile = new File([validExcelBuffer], 'test-hallazgos.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const { result } = renderHook(() => useExcelValidator(REQUIRED_COLUMNS));
      const isValid = await result.current.validateExcelFile(validFile);
      expect(isValid).toBe(true);
    });

    it('debería rechazar si faltan columnas requeridas', async () => {
      const invalidFile = new File([invalidExcelBuffer], 'test-hallazgos-invalid.xlsx', {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const { result } = renderHook(() => useExcelValidator(REQUIRED_COLUMNS));
      
      await expect(result.current.validateExcelFile(invalidFile))
        .rejects
        .toThrow('Faltan las siguientes columnas requeridas: Km Inicio Elemento');
    });

  });

  describe('Pruebas de Integración', () => {
    it('debería manejar errores de lectura del archivo', async () => {
      // Sobrescribir el mock para este test específico
      const ErrorMockFileReader = vi.fn().mockImplementation(() => ({
        onload: null,
        onerror: null,
        readAsArrayBuffer: function() {
          if (this.onerror) {
            this.onerror(new Error('Error al leer el archivo'));
          }
        }
      }));

      Object.defineProperties(ErrorMockFileReader, {
        EMPTY: { value: 0 },
        LOADING: { value: 1 },
        DONE: { value: 2 }
      });

      global.FileReader = ErrorMockFileReader as unknown as typeof FileReader;

      const { result } = renderHook(() => useExcelValidator(REQUIRED_COLUMNS));
      
      await expect(result.current.validateExcelFile(mockFile))
        .rejects
        .toThrow('Error al leer el archivo');
    });

  });
});
