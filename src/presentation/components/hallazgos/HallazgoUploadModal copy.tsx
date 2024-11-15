import { Modal, UploadProps, Upload, Alert, Spin } from 'antd';
import { useResponsive } from '@/hooks/useResponsive';
import { FiUpload } from "react-icons/fi";
import { HallazgoService } from "@/services";
import { useState } from 'react';
import * as XLSX from 'xlsx';

interface HallazgoUploadModalProps {
  showModal: boolean;
  handleModalOk: () => void;
  handleModalCancel: () => void;
}

// Tipo para el estado del proceso
type ProcessStatus = 'idle' | 'validating' | 'uploading' | 'success' | 'error';

const { Dragger } = Upload;

const REQUIRED_COLUMNS = [
  'Macroubicacion',
  'Id Elemento',
  'Nombre',
  'Tipo Elemento',
  'Km Inicio Elemento',
  'Tipo Problema',
  'Aspecto Fiscalización',
  'Descripción del problema',
  'Fecha detección',
  'Fecha límite corrección',
  'Fecha Solución',
  'Estado',
  'Gravedad',
  'Id Ficha'
];

const HallazgoUploadModal: React.FC<HallazgoUploadModalProps> = ({
  showModal,
  handleModalOk,
  handleModalCancel
}) => {
  const {lg} = useResponsive();
  const [processStatus, setProcessStatus] = useState<ProcessStatus>('idle');
  const [uploadMessage, setUploadMessage] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');

  const validateExcelFile = (file: File): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = e.target?.result as ArrayBuffer;
          const workbook = XLSX.read(new Uint8Array(data), { type: 'array' });
          const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
          
          if (jsonData.length < 2) {
            reject(new Error('El archivo está vacío o no contiene datos'));
            return;
          }
          
          const headers = (jsonData[0] as string[]).map(header => 
            header.toLowerCase().trim()
          );
          
          const missingColumns = REQUIRED_COLUMNS.filter(
            col => !headers.includes(col.toLowerCase())
          );
          
          if (missingColumns.length > 0) {
            reject(new Error(`Faltan las siguientes columnas requeridas: ${missingColumns.join(', ')}`));
            return;
          }
          
          resolve(true);
        } catch (error) {
          reject(new Error('Error al procesar el archivo Excel'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Error al leer el archivo'));
      };
      
      reader.readAsArrayBuffer(file);
    });
  };

  const props: UploadProps = {
    name: 'file',
    multiple: false,
    accept: '.xls,.xlsx',
    maxCount: 1,
    showUploadList: false, // Ocultamos la lista por defecto para mostrar nuestro propio feedback
    beforeUpload: async (file) => {
      setFileName(file.name);
      setProcessStatus('validating');
      setUploadMessage('Validando estructura del archivo...');
      const isExcel = file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
                      file.type === 'application/vnd.ms-excel';
      
      if (!isExcel) {
        setProcessStatus('error');
        setUploadMessage('Solo se permiten archivos Excel (.xls o .xlsx)');
        return Upload.LIST_IGNORE;
      }

      try {
        // Emular un retraso de 2 segundos
        await new Promise(resolve => setTimeout(resolve, 2000));
        await validateExcelFile(file);
        return true;
      } catch (error) {
        setProcessStatus('error');
        setUploadMessage(error instanceof Error ? error.message : 'Error al validar el archivo');
        return Upload.LIST_IGNORE;
      }
    },
    customRequest: async ({ file, onSuccess, onError }) => {
      setProcessStatus('uploading');
      setUploadMessage('Subiendo archivo...');

      try {
        if (file instanceof File) {
          await HallazgoService.fileUpload(file);
          onSuccess?.('OK');
          setProcessStatus('success');
          setUploadMessage(`${file.name} se ha cargado correctamente.`);
        } else {
          throw new Error('El archivo no es válido');
        }
      } catch (error) {
        onError?.(error as Error);
        setProcessStatus('error');
        setUploadMessage(`Error al cargar ${file instanceof File ? file.name : 'el archivo'}.`);
      }
    },
    onDrop(_e) {
      // Reseteamos el estado cuando se arrastra un nuevo archivo
      if (processStatus === 'success' || processStatus === 'error') {
        setProcessStatus('idle');
        setUploadMessage('');
      }
    },
  };

  const getAlertType = () => {
    switch (processStatus) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'validating':
      case 'uploading':
        return 'info';
      default:
        return 'info';
    }
  };

  const renderProcessingContent = () => {
    if (processStatus === 'idle') return null;

    return (
      <Alert
        style={{marginTop: '1rem'}}
        message={
          processStatus === 'success' ? 'Éxito' :
          processStatus === 'validating' ? 'Validando archivo' :
          processStatus === 'uploading' ? 'Subiendo archivo' : 'Error'
        }
        description={
          <div>
            <div><strong>Archivo:</strong> {fileName}</div>
            <div>{uploadMessage}</div>
          </div>
        }
        type={getAlertType()}
        showIcon
      />
    );
  };

  return (
    <Modal 
      width={lg ? 742 : 520} 
      title="SUBIR EXCEL DE HALLAZGOS" 
      open={showModal} 
      onOk={handleModalOk} 
      okText="Guardar"
      onCancel={handleModalCancel}
      okButtonProps={{
        disabled: processStatus === 'validating' || processStatus === 'uploading'
      }}
    >
      <div style={{padding: lg ? "64px 64px 64px 64px" : "0"}}>
        <Dragger {...props}>
          <p className="ant-upload-drag-icon">
            {processStatus === 'validating' || processStatus === 'uploading' ? <Spin size='large' /> : <FiUpload size={32} />}
          </p>
          <p className="ant-upload-text">
            Haga clic o arrastre el Excel en esta área para cargarlo
          </p>
          <p className="ant-upload-hint">
            El archivo debe contener las siguientes columnas: {REQUIRED_COLUMNS.join(', ')}
          </p>
        </Dragger>
        {renderProcessingContent()}
      </div>
    </Modal>
  );
};

export default HallazgoUploadModal;
