import React, { useState } from 'react';
import { Button, Flex, Segmented } from 'antd';
import { FiSliders } from 'react-icons/fi';
import { useResponsive } from '@/hooks/useResponsive';

const UserFilters: React.FC = () => {
  const [showFilters, setShowFilters] = useState(false);
  const { xl } = useResponsive();

  const toggleFilters = () => {
    setShowFilters(prev => !prev);
  };

  return (
    <Flex vertical={xl ? false : true} gap="middle">
      <Button
        size="large"
        type="primary"
        icon={<FiSliders />}
        onClick={toggleFilters}
      />
      <Flex id="filtersUsuario" vertical={xl ? false : true} gap="middle" style={{ 
        paddingRight: "24px",
        opacity: showFilters ? 1 : 0,
        visibility: showFilters ? 'visible' : 'hidden',
        height: showFilters ? 'auto' : 0,
        width: showFilters ? 'auto' : 0,
        overflow: 'hidden',
        transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out, height 0.3s ease-in-out'
      }}>
        <Segmented<string>
          options={['Conectado', 'No Conectado', 'En Ruta', 'En Gestión']}
          size="large"
          onChange={(value:string) => {
            console.log(value); // string
          }}
        />
      </Flex>
    </Flex>
  );
};

export default UserFilters;

