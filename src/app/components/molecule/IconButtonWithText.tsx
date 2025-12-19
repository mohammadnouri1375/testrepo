import { Button, Stack, SxProps } from '@mui/material';
import { ReactNode } from 'react';

type IconButtonWithTextType = {
  onClick?: () => void;
  icon?: ReactNode;
  text: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  variant?: 'contained' | 'outlined' | 'text';
  color?: 'primary' | 'secondary' | 'error' | 'success';
  sx?: SxProps;
  height?: string;
  width?: string;
};

const IconButtonWithText = ({
  onClick,
  icon,
  text,
  disabled = false,
  type = 'button',
  fullWidth = false,
  variant = 'contained',
  color = 'secondary',
  sx,
  height,
  width,
}: IconButtonWithTextType) => {
  return (
    <>
      <Button
        onClick={onClick ?? undefined}
        variant={variant}
        disabled={disabled}
        fullWidth={fullWidth}
        type={type}
        color={color}
        sx={{ ...sx, px: '16px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', height: height, width: width }}
      >
        <Stack direction={'column'} alignItems={'center'} spacing={0.5}>
          <Stack>{icon}</Stack>
          <Stack>{text}</Stack>
        </Stack>
      </Button>
    </>
  );
};

export default IconButtonWithText;
