import { Box, Divider, Grid, Stack, Typography, useTheme } from '@mui/material';
import React from 'react';
import { DotIcon } from '../../Iconify/DotIcon';
type BulletCardProps = {
  title?: string;
  items: { title: string; value: string | number; lgSize?: number }[];
};
const BulletCard = ({ title, items }: BulletCardProps) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        borderRadius: '12px',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      {title && (
        <>
          <Typography variant="h6" fontWeight={700} p="16px" pb={0}>
            {title}
          </Typography>
          <Divider sx={{ width: '100%', my: 1 }} />{' '}
        </>
      )}
      <Grid container spacing={2} p="16px">
        {items.map((item, index) => (
          <Grid key={index} item xs={12} sm={12} md={12} lg={item.lgSize || 6} justifyContent="start">
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%">
              <Stack direction="row" alignItems="center" justifyContent="start" width="100%">
                <DotIcon color={theme.palette.primary.main} />
                <Typography variant="body1" fontWeight={400} color={(theme) => theme.palette.grey[600]}>{`${item.title} :`}</Typography>
                <Typography sx={{ mx: 2 }} variant="body1" fontWeight={500} color={(theme) => theme.palette.grey[900]}>
                  {item.value}
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BulletCard;
