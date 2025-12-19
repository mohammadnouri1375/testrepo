import { SolarRoundAltArrowRightBoldDuotone } from '../../Iconify/SolarRoundAltArrowRightBoldDuotone';
import { alpha, Box, useTheme } from '@mui/material';
import { SolarRoundAltArrowLeftBoldDuotone } from '../../Iconify/SolarRoundAltArrowLeftBoldDuotone';
import { useNavigate } from 'react-router-dom';
type RouteButtonPropType = {
  onClick?: () => void;
  arrowLeft?: boolean;
  arrowRight?: boolean;
};

const RouteButton = ({ onClick, arrowLeft, arrowRight }: RouteButtonPropType) => {
  const theme = useTheme();
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '56px',
        height: '56px',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: (theme) => alpha(theme.palette.secondary.main, 0.2),
        borderRadius: '12px',
        '&:hover': {
          backgroundColor: (theme) => alpha(theme.palette.secondary.main, 0.3),
        },
      }}
      onClick={onClick ?? (() => navigate(-1))}
    >
      {arrowLeft && <SolarRoundAltArrowLeftBoldDuotone color={theme.palette.secondary.main} />}
      {arrowRight && <SolarRoundAltArrowRightBoldDuotone color={theme.palette.secondary.main} />}
    </Box>
  );
};

export default RouteButton;
