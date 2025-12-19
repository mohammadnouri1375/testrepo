import { Button, SxProps } from '@mui/material';
import React from 'react';
import { SolarFilterLineDuotone } from '../../Iconify/SolarFilterLineDuotone';

type FilterButtonType = {
  onClick: () => void;
  sx?: SxProps;
};

const FilterButton = ({ onClick, sx }: FilterButtonType) => {
  return (
    <>
      <Button variant="outlined" startIcon={<SolarFilterLineDuotone />} color="secondary" onClick={onClick} sx={{ ...sx, minWidth: '107px' }}>
        فیلتر
      </Button>
    </>
  );
};

export default FilterButton;
