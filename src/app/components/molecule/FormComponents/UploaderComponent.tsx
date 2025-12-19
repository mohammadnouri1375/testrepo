import React, { useRef, useState } from 'react';
import { TextField, Box, styled, FormControl, FormHelperText, Menu, MenuItem, Divider, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material';
import { Controller, Control, FieldErrors, FieldValues, Path } from 'react-hook-form';
import { memo } from 'react';
import { SolarMenuDotsCircleOutline } from '../../../Iconify/SolarMenuDotsCircleOutline';
import { SolarUploadOutline } from '../../../Iconify/SolarUploadOutline';
import { SolarDownloadOutline } from '../../../Iconify/SolarDownloadOutline';
import { SolarTrashBinTrashOutline } from '../../../Iconify/SolarTrashBinTrashOutline';
import { get } from 'lodash';
import getBaseUrls from '../../../configs/apiRequests/BaseUrls';
import toast from 'react-hot-toast';

const ButtonStyled = styled(LoadingButton)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: { width: '100%', textAlign: 'center' },
  '& .MuiButton-startIcon': { marginRight: 0, marginLeft: 8 },
}));

interface UploaderComponentProps<T extends FieldValues = any> {
  control: Control<T>;
  errors?: FieldErrors<T>;
  controllerName: Path<T>;
  label: string;
  disabled?: boolean;
  required?: boolean;
  rtl?: boolean;
  readOnly?: boolean;
}

interface ErrorObject {
  message?: string;
}

const UploaderComponent = <T extends FieldValues>({
  control,
  errors,
  controllerName,
  label,
  disabled = false,
  required = true,
  rtl = true,
  readOnly = false,
}: UploaderComponentProps<T>) => {
  const [isHovered, setIsHovered] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = useTheme();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>, onChange: (value: File | null) => void) => {
    const file = event.target.files?.[0] || null;
    if (file) {
      // only accept images
      if (file.type && file.type.startsWith('image/')) {
        // check file size (2MB = 2 * 1024 * 1024 bytes)
        const maxSize = 2 * 1024 * 1024;
        if (file.size <= maxSize) {
          onChange(file);
        } else {
          toast.error('حجم فایل نباید بیشتر از ۲ مگابایت باشد');
          onChange(null);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      } else {
        toast.error('فقط تصویر مجاز است');  
        onChange(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };
  const handleDelete = (onChange: (value: File | null) => void) => {
    onChange(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    handleMenuClose();
  };

  const getErrorMessage = () => {
    const error = get(errors, controllerName) as ErrorObject | undefined;
    return error?.message;
  };

  const getFileName = (value: any): string => {
    if (!value) return '';
    if (value instanceof File) return value.name;
    if (typeof value === 'string') {
      return value.split('/').pop() || 'دانلود فایل';
    }
    return '';
  };

  const handleDownload = (value: any) => {
    if (!value) return;

    if (value instanceof File) {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(value);
      link.download = value.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else if (typeof value === 'string') {
      const link = document.createElement('a');
      // if your backend serves files at /media/... directly:
      link.href = value.startsWith('http') ? value : `${getBaseUrls.main}${value}`;
      link.target = '_blank';
      link.download = getFileName(value);
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    handleMenuClose();
  };

  const errorMessage = getErrorMessage();

  return (
    <FormControl fullWidth error={Boolean(errorMessage)}>
      <Controller
        name={controllerName}
        control={control}
        render={({ field: { onChange, value } }) => (
          <Box display="flex" alignItems="center" width="100%">
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={(e) => handleFileSelect(e, onChange)}
              accept="image/*"
              disabled={disabled || readOnly}
            />
            <TextField
              label={
                <>
                  {label}
                  {!readOnly && !disabled && required && (
                    <Typography component="span" color="error">
                      *
                    </Typography>
                  )}
                </>
              }
              value={getFileName(value)}
              placeholder="نام فایل"
              disabled={disabled || readOnly}
              error={Boolean(errorMessage)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    borderTopRightRadius: 0,
                    borderBottomRightRadius: 0,
                    borderRightColor: 'transparent',
                    borderWidth: 1,
                  },
                  '&.Mui-disabled': { '& fieldset': { borderRightColor: 'transparent' } },
                },
              }}
              InputProps={{ readOnly: true, dir: rtl ? 'rtl' : 'ltr' }}
              fullWidth
            />

            {!value ? (
              <ButtonStyled
                variant="outlined"
                color="secondary"
                disabled={disabled || readOnly}
                onClick={() => fileInputRef.current?.click()}
                startIcon={
                  <SolarUploadOutline style={{ color: isHovered ? 'white' : theme.palette.secondary.main, width: 20, height: 20, marginLeft: 4 }} />
                }
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, height: 52, '&:hover': { backgroundColor: theme.palette.secondary.main } }}
              >
                بارگذاری
              </ButtonStyled>
            ) : (
              <>
                <ButtonStyled
                  variant="outlined"
                  color="secondary"
                  disabled={disabled || readOnly}
                  onClick={handleMenuOpen}
                  startIcon={
                    <SolarMenuDotsCircleOutline
                      style={{ color: isHovered ? 'white' : theme.palette.secondary.main, width: 20, height: 20, marginLeft: 4 }}
                    />
                  }
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  sx={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, height: 52, '&:hover': { backgroundColor: theme.palette.secondary.main } }}
                >
                  عملیات
                </ButtonStyled>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  dir={rtl ? 'rtl' : 'ltr'}
                  sx={{
                    '& .MuiPaper-root': {
                      border: '1px solid',
                      borderColor: theme.palette.grey[200],
                      minWidth: 100,
                      boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      mt: 1,
                    },
                  }}
                >
                  <MenuItem onClick={() => handleDownload(value as File)}>
                    <SolarDownloadOutline style={{ color: theme.palette.secondary.main, width: 20, height: 20, marginLeft: 4 }} />
                    دانلود
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={() => handleDelete(onChange)} sx={{ color: theme.palette.error.main }}>
                    <SolarTrashBinTrashOutline style={{ color: theme.palette.error.main, width: 20, height: 20, marginLeft: 4 }} />
                    حذف
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        )}
      />
      {errorMessage && <FormHelperText error>{errorMessage}</FormHelperText>}
    </FormControl>
  );
};

export default memo(UploaderComponent);
