import { Box } from '@mui/material';
import React from 'react';
type SquareImageRendererProps = {
  src?: string;
  width?: string;
  height?: string;
  borderRadius?: string;
};
const SquareImageRenderer = ({ src, width = '219px', height = '150px', borderRadius = '12px' }: SquareImageRendererProps) => {
  return src ? (
    <Box
    onClick={() => window.open(src, '_blank')}
      component={'img'}
      src={src}
      sx={{
        width: width,
        cursor: 'pointer',
        height: height,
        objectFit: 'cover',
        borderRadius: borderRadius,
        background: 'linear-gradient(180deg, rgba(108, 172, 230, 0.1) 0%, rgba(43, 92, 171, 0.6) 100%)',
      }}
    />
  ) : (
    <Box
      
      component={'img'}
      src={'/media/avatars/img place holder.png'}
      sx={{
        width: width,
        height: height,
        objectFit: 'scale-down',
        borderRadius: borderRadius,
        background: 'linear-gradient(180deg, rgba(108, 172, 230, 0.1) 0%, rgba(43, 92, 171, 0.6) 100%)',
      }}
    />
  );
};

export default SquareImageRenderer;
