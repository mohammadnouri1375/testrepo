import { alpha, Box, IconButton, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { SolarTrashBinTrashBoldDuotone } from '../../Iconify/SolarTrashBinTrashBoldDuotone';
import { SolarGallerySendBoldDuotone } from '../../Iconify/SolarGallerySendBoldDuotone';
import { getTypographyStyle } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';
import { Control, Controller } from 'react-hook-form';

const ImageUploadBox = ({
  controllerName,
  control,
  imageSrc,
  isRenewalRegistration = false,
}: {
  controllerName: string;
  control: Control<any>;
  imageSrc: string | null;
  isRenewalRegistration?: boolean;
}) => {
  const [image, setImage] = useState<string | null>(imageSrc);
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>, onChange: (value: File | null) => void) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file) {
        onChange(file);
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImage(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = () => setImage(null);

  return (
    <Box
      onClick={() => {
        if (isRenewalRegistration) {
          return;
        }
        document.getElementById('file-input')?.click();
      }}
      sx={{
        width: '100%',
        height: '200px',
        border: image ? 'none' : '1px dashed #2B5CAB',
        bgcolor: '#EAEFF7',
        color: (theme) => theme.palette.primary.main,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '12px',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {!image && (
        <Controller
          name={controllerName}
          control={control}
          render={({ field: { onChange, value } }) => (
            <input
              type="file"
              id="file-input"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                handleUpload(e, onChange);
              }}
            />
          )}
        />
      )}

      {image ? (
        <>
          <img src={image} alt="uploaded" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

          {!isRenewalRegistration && (
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleDelete();
              }}
              color="error"
              sx={{ position: 'absolute', bottom: 8, right: 8, bgcolor: 'white', borderRadius: '12px', p: 1.5 }}
              size="large"
            >
              <SolarTrashBinTrashBoldDuotone />
            </IconButton>
          )}
        </>
      ) : (
        <>
          <Stack alignItems="center" justifyContent="center" gap={1}>
            <SolarGallerySendBoldDuotone style={{ width: 48, height: 48 }} />
            <Typography color={(theme) => theme.palette.primary.main} style={getTypographyStyle('body1', 'DEMIBOLD')}>
              بارگذاری عکس مسابقات
            </Typography>
            <Typography color={(theme) => alpha(theme.palette.primary.main, 0.5)} textAlign="center" style={getTypographyStyle('body2', 'REGULAR')}>
              فرمت‌های PNG, JPG, JPEG
              <br />
              تا حداکثر حجم ۱۰MB
            </Typography>
          </Stack>
        </>
      )}
    </Box>
  );
};

export default ImageUploadBox;
