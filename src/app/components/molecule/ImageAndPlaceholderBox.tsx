import { useState } from 'react';
import { Box } from '@mui/material';
import { SolarGalleryRoundBoldDuotone } from '../../Iconify/SolarGalleryRoundBoldDuotone';

const ImageAndPlaceholderBox = ({
  src,
  onClick,
  color,
}: {
  src: string;
  onClick?: () => void;
  color: 'error' | 'secondary' | 'success' | 'primary';
}) => {
  const [imgError, setImgError] = useState(false);

  const showPlaceholder = !src || imgError;

  return (
    <Box
      sx={{
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        backgroundColor: (theme) => theme.palette[color].main,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        color: 'white',
      }}
      onClick={onClick}
    >
      {showPlaceholder ? (
        <SolarGalleryRoundBoldDuotone />
      ) : (
        <img src={src} onError={() => setImgError(true)} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
      )}
    </Box>
  );
};

export default ImageAndPlaceholderBox;
