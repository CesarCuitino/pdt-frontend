import React from 'react';
import { DatePicker, DatePickerProps, Flex, Select } from 'antd';
import { DefaultOptionType } from 'antd/es/select';

interface FiltersProps {
  showFilters: boolean;
  optionsUsers: DefaultOptionType[];
  optionsGravedad: DefaultOptionType[];
  onChangeGravedad: (value: string) => void;
  onDateChange: DatePickerProps['onChange'];
}

const Filters: React.FC<FiltersProps> = ({ showFilters, optionsUsers, optionsGravedad, onChangeGravedad, onDateChange }) => {
  return (
    <Flex id="filters" vertical gap="middle" style={{ 
      opacity: showFilters ? 1 : 0,
      visibility: showFilters ? 'visible' : 'hidden',
      height: showFilters ? 'auto' : 0,
      overflow: 'hidden',
      transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out, height 0.3s ease-in-out'
    }}>
      <Select
        showSearch
        size="large"
        placeholder="Usuarios"
        optionFilterProp="label"
        options={optionsUsers}
      />
      <Select
        showSearch
        size="large"
        placeholder="Gravedad"
        optionFilterProp="label"
        options={optionsGravedad}
        onChange={onChangeGravedad}
      />
      <DatePicker placeholder="Fecha límite" size="large" onChange={onDateChange} />
    </Flex>
  );
};

export default Filters;