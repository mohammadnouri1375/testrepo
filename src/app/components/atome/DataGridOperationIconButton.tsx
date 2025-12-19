import { alpha, Box, useTheme } from '@mui/material';
import { SolarRoundAltArrowLeftBoldDuotone } from '../../Iconify/SolarRoundAltArrowLeftBoldDuotone';

const DataGridOperationIconButton = ({ onClick }: { onClick: () => void }) => {
  const theme = useTheme();
  return (
    <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          overflow: 'hidden',
          backgroundColor: (theme)=>alpha (theme.palette.secondary.light, 0.2),
          borderRadius: '12px',
          '&:hover': {
            backgroundColor: (theme)=>alpha (theme.palette.secondary.light, 0.3),
          },
        }}
        style={{ cursor: 'pointer' }}
        onClick={onClick}
      >
        <SolarRoundAltArrowLeftBoldDuotone color={theme.palette.secondary.main} />
      </Box>
    </Box>
  );
};

export default DataGridOperationIconButton;
