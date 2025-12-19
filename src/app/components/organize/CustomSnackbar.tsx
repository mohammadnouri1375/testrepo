import { Box, Stack, Typography } from '@mui/material';
import { ReactNode } from 'react';
import { getTypographyStyle } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';

type SnackbarProps = {
  title: string;
  bgColor: 'secondary' | 'success' | 'error' | 'primary';
  fontColor?: string;
  icon?: ReactNode;
};

const CustomSnackbar = ({ bgColor, fontColor = 'white', icon, title }: SnackbarProps) => {
  return (
    <Box
      sx={{
        height: 56,
        bgcolor: (theme) => theme.palette[bgColor].main,
        p: 2,
        width: '100%',
        marginTop: 2,
        marginX: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'start',
        borderRadius: '12px',
      }}
    >
      <Stack direction={'row'} alignItems={'center'} gap={1}>
        {icon && <Box sx={{ color: 'white', display: 'flex', alignItems: 'center' }}>{icon}</Box>}
        <Typography style={getTypographyStyle('body1', 'DEMIBOLD')} color={fontColor}>
          {title}
        </Typography>
      </Stack>
    </Box>
  );
};

export default CustomSnackbar;
