import { alpha, Box, useTheme } from '@mui/material';

const CommonBoxWithContent = ({
  Icon,
  body,
  onClick,
  color,
  height = '56px',
}: {
  Icon?: React.ElementType;
  body?: React.ReactNode;
  onClick?: () => void;
  color: 'error' | 'secondary' | 'success' | 'primary' | 'grey';
  height?: string;
}) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: '56px',
        minHeight: '56px',
        height: height,
        cursor: 'pointer',
        backgroundColor: (theme) => (color === 'grey' ? theme.palette.grey[200] : alpha(theme.palette[color].main, 0.2)),
        borderRadius: '12px',
        overflow: 'hidden',
        '&:hover': {
          backgroundColor: (theme) => (color === 'grey' ? theme.palette.grey[200] : alpha(theme.palette[color].main, 0.3)),
        },
      }}
      onClick={onClick}
    >
      {Icon && <Icon color={color === 'grey' ? theme.palette.grey[600] : theme.palette[color].main} />}
      {body && body}
    </Box>
  );
};

export default CommonBoxWithContent;
