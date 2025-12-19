import { Card, CardContent, CardHeader, Divider, SxProps } from '@mui/material';
import { ReactNode } from 'react';

type CustomCardType = {
  header: ReactNode;
  children: ReactNode;
  sx?: SxProps;
};

const CustomCard = ({ header, children, sx }: CustomCardType) => {
  return (
    <>
      <Card sx={sx}>
        <CardHeader title={header} />
        <Divider variant="fullWidth" />
        <CardContent>{children}</CardContent>
      </Card>
    </>
  );
};

export default CustomCard;
