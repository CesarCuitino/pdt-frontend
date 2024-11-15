import { Button, Flex, Select, DatePicker } from 'antd';
import locale from 'antd/es/date-picker/locale/es_ES';
import { FiSliders } from 'react-icons/fi';
import { filterType, useHallazgoFiltersStore } from '@/stores/hallazgofilters.store';
import { useResponsive } from '@/hooks/useResponsive';
import { useCallback, useRef } from 'react';

interface HallazgoFiltersProps {}

const HallazgoFilters: React.FC<HallazgoFiltersProps> = () => {
  const {
    filters,
    optionsUsers,
    optionsGravedad,
    optionsAspectosFiscalizacion,
    optionsEstado,
    setFilter
  } = useHallazgoFiltersStore();
  const { xl } = useResponsive();
  const showHallazgoFilters = useRef(false);
  const hallazgoFilterContainer = useRef<HTMLDivElement>(null);
  
  const toggleFilters = useCallback(() => {
    showHallazgoFilters.current = !showHallazgoFilters.current;
    if (hallazgoFilterContainer.current) {
      const style = hallazgoFilterContainer.current.style;
      style.opacity = showHallazgoFilters.current ? "1" : "0";
      style.visibility = showHallazgoFilters.current ? "visible" : "hidden";
      style.height = showHallazgoFilters.current ? "auto" : "0";
      style.width = showHallazgoFilters.current ? "auto" : "0";
    }
  }, []);

  return (
    <Flex vertical={xl ? false : true} gap="middle">
      <Button
        id="hallazgo-filters-toggle"
        size="large"
        type="primary"
        icon={<FiSliders />}
        onClick={toggleFilters}
      />
      <Flex data-testid="hallazgo-filters" id="filters" vertical={xl ? false : true} gap="middle" ref={hallazgoFilterContainer} style={{ 
        paddingRight: "24px",
        opacity: 0,
        visibility: 'hidden',
        height: 0,
        width: 0,
        overflow: 'hidden',
        transition: 'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out, height 0.3s ease-in-out'
      }}>
        <Select
          data-testid="hallazgo-filters-user"
          showSearch
          size="large"
          placeholder="Usuarios"
          optionFilterProp="label"
          options={optionsUsers}
          value={filters.user}
          onChange={(value) => {console.log("value onChange User:",value, typeof value); setFilter(filterType.user, value)}}
        />
        <Select
          data-testid="hallazgo-filters-gravedad"
          showSearch
          size="large"
          placeholder="Gravedad"
          optionFilterProp="value"
          options={optionsGravedad}
          value={filters.gravedad}
          onChange={(value) => setFilter(filterType.gravedad, value)}
          style={{ minWidth: '164px' }}
        />
        <Select
          data-testid="hallazgo-filters-aspectoFiscalizacion"
          showSearch
          size="large"
          placeholder="Aspecto fiscalización"
          optionFilterProp="label"
          options={optionsAspectosFiscalizacion}
          value={filters.aspectoFiscalizacion}
          onChange={(value) => setFilter(filterType.aspectoFiscalizacion, value)}
          style={{ minWidth: '242px' }}
        />
        <Select
          data-testid="hallazgo-filters-estadoGestion"
          showSearch
          size="large"
          placeholder="Estado"
          optionFilterProp="label"
          options={optionsEstado}
          value={filters.estadoGestion}
          onChange={(value) => setFilter(filterType.estadoGestion, value)}
          style={{ minWidth: '144px' }}
        />
        <DatePicker
          data-testid="hallazgo-filters-fechaLimite"
          placeholder="Fecha límite"
          size="large"
          locale={{
            ...locale,
            lang: {
              ...locale.lang,
              today: 'Hoy',
            },
          }}
          onChange={(_, dateString) => {
            setFilter(filterType.fechaLimite, dateString);
          }}
        />
      </Flex>
    </Flex>
  );
};

export default HallazgoFilters;