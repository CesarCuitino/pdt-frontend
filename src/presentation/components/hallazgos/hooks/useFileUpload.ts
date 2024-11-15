import { useState } from 'react';
import { HallazgoService } from '@/services';
import { StandardResponse } from '@/shared/types';

// Tipo para el estado del proceso
type ProcessStatus = 'idle' | 'validating' | 'uploading' | 'success' | 'error';

interface FileUploadService {
  fileUpload: (file: File) => Promise<StandardResponse>;
}

interface UseFileUploadProps {
  uploadService?: FileUploadService;
}

export const useFileUpload = ({ uploadService = HallazgoService }: UseFileUploadProps = {}) => {
  const [state, setState] = useState<{
    status: ProcessStatus;
    message: string;
    fileName: string;
  }>({
    status: 'idle',
    message: '',
    fileName: ''
  });

  const uploadFile = async (file: File) => {
    setState(prev => ({
      ...prev,
      status: 'uploading',
      message: 'Subiendo archivo...'
    }));

    try {
      await uploadService.fileUpload(file);
      setState(prev => ({
        ...prev,
        status: 'success',
        message: `${file.name} se ha cargado correctamente.`
      }));
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        status: 'error',
        message: `Error al cargar ${file.name}.`
      }));
      throw error;
    }
  };

  const resetState = () => {
    setState({
      status: 'idle',
      message: '',
      fileName: ''
    });
  };

  return {
    processStatus: state.status,
    uploadMessage: state.message,
    fileName: state.fileName,
    setFileName: (fileName: string) => setState(prev => ({ ...prev, fileName })),
    setProcessStatus: (status: ProcessStatus) => setState(prev => ({ ...prev, status })),
    setUploadMessage: (message: string) => setState(prev => ({ ...prev, message })),
    uploadFile,
    resetState
  };
};
