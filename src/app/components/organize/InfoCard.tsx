
import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

interface InfoCardProps {
  title: string,
  icon:React.ReactElement,
  path: string,
}

const InfoCard: React.FC<InfoCardProps> = ({ title, icon, path }) => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Grid item xs={12} sm={12} md={12} lg={2} xl={2}>

       
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%',height: 200, borderRadius: 1.5, color:theme.palette.primary.main,
    bgcolor : (theme) => theme.palette.background.paper,
      ':hover': {
        background: `linear-gradient(315deg,${theme.palette.primary.main}, ${alpha(theme.palette.primary.light, 0.9)})`,
        color:"White",
    }}} 
    onClick={() => navigate(path)}
    >
       {icon}
      <Typography variant="h6" fontWeight={700} mt={2}>
        {title}
      </Typography>
    </Box>
    </Grid>
  );
};

export default InfoCard;
