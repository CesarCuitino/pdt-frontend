import { useState, type FC } from "react";
import { Button, Space, Divider, Flex, Typography, List } from "antd";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { FiInfo, FiNavigation, FiPlus } from "react-icons/fi";
import HallazgoResume from "@/presentation/components/hallazgos/HallazgoResume";
import { formatDate } from "@/shared/utils/formatDate";
//import { UserService } from "@/services/";
import { User } from "@/modules/user/domain/User";
import TextArea from "antd/es/input/TextArea";
import { Image, Upload } from 'antd';
import type { GetProp, UploadFile, UploadProps } from 'antd';
import { useResponsive } from "@/hooks/useResponsive";
import { useAuthStore } from "@/stores/auth.store";
import { isUserTerrenoInGestion } from "@/presentation/utils/role.utils";
import { snackbar } from "@/shared/utils/snackbarManager";
//import { Auth } from "@/modules/auth/domain/Auth";

interface HallazgoProps {
  hallazgo: Hallazgo | null;
}

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const { Text, Title } = Typography;

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });


const HallazgoContent: FC<HallazgoProps> = ({ hallazgo }) => {

  if (!hallazgo) return <></>;

  const { authUser } = useAuthStore() as { authUser: User };
  console.log("authUser en HallazgoContent", authUser);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const { lg } = useResponsive();

  const dataReportes = hallazgo.reportes.map((reporte) => ({
    title: reporte.descripcion,
  }));

  const dataHistorial = hallazgo.historial.map((historial) => ({
    title: historial.descripcion,
  }));

  const handleIniciarGestion = async () => {
    try {
      /*const updatedUser = await UserService.update({ 
        ...authUser, 
        id_hallazgo_gestion_iniciada: authUser.id_hallazgo_gestion_iniciada ? null : hallazgo.id 
      });*/
      //setAuth(updatedUser, { accessToken: null, refreshToken: null });
    } catch (error) {
      console.error("Error al actualizar el usuario:", error);
      snackbar.error("Error al actualizar el estado de gestión");
    }
  };

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  const uploadButton = (
    <button style={{ border: 0, background: 'none' }} type="button">
      <FiPlus />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );
  
  return (
    <Flex style={{padding: lg ? "0 64px 64px 64px" : "0"}} gap="middle" className="w-full border-0 p-0 shadow-none" vertical>
      <Space direction="vertical">
        <HallazgoResume hallazgo={hallazgo} />
      </Space>
      
        <Title level={4}>Problema</Title>
        <Text>{hallazgo.descripcion_problema }</Text>
        <Divider />
        <Title level={4}>Detalle</Title>
        <Flex gap="small" align="center"><FiInfo /><Text>{hallazgo.tipo_elemento}</Text></Flex>
        <Flex gap="small" align="center"><FiInfo /><Text>{hallazgo.tipo_problema}</Text></Flex>
        <Flex gap="small" align="center"><FiInfo /><Text>{formatDate(hallazgo.fecha_deteccion)}</Text></Flex>
        <Flex gap="small" align="center"><FiInfo /><Text>{hallazgo.id_ficha}</Text></Flex>
        <Divider />
        <Title level={4}>Reportes</Title>
        <List
          itemLayout="horizontal"
          size="small"
          dataSource={dataReportes}
          bordered
          renderItem={item => (
            <List.Item actions={[<Button variant="outlined">ver</Button>]}>
              <List.Item.Meta
                title={item.title}
              />
            </List.Item>
          )}
        />
        {authUser.id_hallazgo_gestion_iniciada === hallazgo.id &&
        <Space direction="vertical" size="middle">
          <TextArea placeholder="Reporte" />
          <Upload
            action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            listType="picture-card"
            fileList={fileList}
            onPreview={handlePreview}
            onChange={handleChange}
          >
            {fileList.length >= 8 ? null : uploadButton}
          </Upload>
          {previewImage && (
            <Image
              wrapperStyle={{ display: 'none' }}
              preview={{
                visible: previewOpen,
                onVisibleChange: (visible) => setPreviewOpen(visible),
                afterOpenChange: (visible) => !visible && setPreviewImage(''),
              }}
              src={previewImage}
            />
          )}
          <Button type="default">Enviar Reporte</Button>
        </Space>
        }
        <Divider />
        <Title level={4}>Historial</Title>
        <List
          itemLayout="horizontal"
          size="small"
          dataSource={dataHistorial}
          bordered
          renderItem={item => (
            <List.Item>
              <List.Item.Meta
                title={item.title}
              />
            </List.Item>
          )}
        />
        {isUserTerrenoInGestion({user:authUser, hallazgo}) &&
        <Space>
          <Button
            onClick={handleIniciarGestion}
            type="primary"
            style={{ backgroundColor: authUser.id_hallazgo_gestion_iniciada ? "#ff4d4f" : "#1677FF" }}
            color={authUser.id_hallazgo_gestion_iniciada ? "danger" : "primary"}
            icon={<FiNavigation />}>
            {authUser.id_hallazgo_gestion_iniciada ? "Terminar Gestión" : "Iniciar Gestión"}
          </Button>
        </Space>
        }
    </Flex>
  );
};

export default HallazgoContent;
