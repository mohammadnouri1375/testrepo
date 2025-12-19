import { alpha, Box, Typography } from '@mui/material';
import React from 'react';

type TiltedChipsProps = {
  title: string;
  color: string;
  size?: 'small' | 'medium' | 'large';
};

const TiltedChips = ({ title, color }: TiltedChipsProps) => {
  return (
    <Box
      sx={{
        backgroundColor: alpha(color, 0.2),
        borderRadius: '12px',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        px: 2,
        py: 1,
        // width: 155,
      }}
    >
      <Typography color={color} variant="body1" fontWeight={700}>
        {title}
      </Typography>
    </Box>
  );
};

export default TiltedChips;
