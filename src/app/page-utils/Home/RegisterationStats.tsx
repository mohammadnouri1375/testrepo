import { Card, CardContent, CardHeader, Divider, Stack } from '@mui/material';
import PieChart from '../../components/charts/PieChart';
import { useEffect, useMemo, useState } from 'react';

const RegisterationStats = () => {
  return (
    <Card sx={{backgroundColor:'red', height: '1000', display: 'flex', flexDirection: 'column' }}>
      <CardHeader title={'مقایسه آمار ثبت نام'} />
      <Divider variant="fullWidth" />
      <CardContent>
        <PieChart
        // data={data}
        // labels={labels}
        />
      </CardContent>
    </Card>
  );
};
export default RegisterationStats;
