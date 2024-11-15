import { Modal, UploadProps, Upload, Alert, Spin } from 'antd';
import { useResponsive } from '@/hooks/useResponsive';
import { FiUpload } from "react-icons/fi";
import { useExcelValidator } from './hooks/useExcelValidator';
import { useFileUpload } from './hooks/useFileUpload';

interface HallazgoUploadModalProps {
  showModal: boolean;
  handleModalOk: () => void;
  handleModalCancel: () => void;
}

const { Dragger } = Upload;

export const REQUIRED_COLUMNS = [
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
  const { lg } = useResponsive();
  const { validateExcelFile } = useExcelValidator(REQUIRED_COLUMNS);
  const {
    processStatus,
    uploadMessage,
    fileName,
    setFileName,
    setProcessStatus,
    setUploadMessage,
    uploadFile,
    resetState
  } = useFileUpload();

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    accept: '.xls,.xlsx',
    maxCount: 1,
    showUploadList: false,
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
      try {
        if (file instanceof File) {
          await uploadFile(file);
          onSuccess?.('OK');
        } else {
          throw new Error('El archivo no es válido');
        }
      } catch (error) {
        onError?.(error as Error);
      }
    },
    onDrop: () => {
      if (processStatus === 'success' || processStatus === 'error') {
        resetState();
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
        <Dragger {...uploadProps}>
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
