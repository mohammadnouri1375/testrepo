import { Box, Card, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { alpha, Stack, useTheme } from '@mui/system';
import { SolarRoundAltArrowRightBoldDuotone } from '../../Iconify/SolarRoundAltArrowRightBoldDuotone';
import { getTypographyStyle, TypographyStyles } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';

const BackButtonCard = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  return (
    <Card
      sx={{
        maxWidth: '100%',
        height: '88px',
        borderRadius: '12px',
        mb: '16px',
        p: '16px',
      }}
    >
      <Stack direction="row" alignItems="center" gap="16px">
        <Box
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate(-1);
          }}
          display="flex"
          alignItems="center"
          gap="16px"
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              overflow: 'hidden',
              backgroundColor:alpha(theme.palette.secondary.light, 0.5),
              borderRadius: '12px',
              '&:hover': {
                backgroundColor:alpha(theme.palette.secondary.light, 0.5),
              },
            }}
          >
            <SolarRoundAltArrowRightBoldDuotone color={theme.palette.secondary.main} />
          </Box>
          <Typography style={getTypographyStyle('h5', 'EXTRABOLD')}>بازگشت</Typography>
        </Box>
      </Stack>
    </Card>
  );
};

export default BackButtonCard;
