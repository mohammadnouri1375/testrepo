import React from 'react';
import { Grid, Card, CardActionArea, CardContent, Typography, Box, useTheme } from '@mui/material';

export interface InfoCardItem {
  key: string;
  title: string;
  icon?: React.ReactElement;
  subtitle?: string;
  onClick?: () => void;
}

interface InfoCardGridProps {
  items: InfoCardItem[];
  cardWidth?: string | number;
  cardHeight?: string | number;
  borderRadius?: number;
  cardBgColor?: string;
  hoverBgColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  titleFontSize?: string;
  subtitleFontSize?: string;
}

const InfoCardGrid: React.FC<InfoCardGridProps> = ({
  items,
  cardWidth,
  cardHeight,
  borderRadius,
  cardBgColor,
  hoverBgColor,
  titleColor,
  subtitleColor,
  titleFontSize,
  subtitleFontSize,
}) => {
  const theme = useTheme();

  return (
    <Grid container spacing={3}>
      {items.map((card) => (
        <Grid item xs={12} sm={6} md={4} lg={3} xl={2} key={card.key}>
          <Card
            sx={{
              width: '227',
              borderRadius: '12',
              backgroundColor: cardBgColor ?? theme.palette.background.paper,
              transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
              '&:hover': {
                background: 'linear-gradient(120.37deg, #6CACE6, #2B5CAB)',
              },
            }}
          >
            <CardActionArea
              onClick={card.onClick}
              sx={{
                height: cardHeight ?? 160,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                p: 2,
              }}
            >
              <Box mb={1.5}>{card.icon}</Box>
              <CardContent sx={{ textAlign: 'center', p: 0 }}>
                <Typography
                  sx={{
                    fontWeight: theme.typography.fontWeightMedium,
                    fontSize: titleFontSize ?? theme.typography.h6.fontSize,
                    color: titleColor ?? theme.palette.text.primary,
                  }}
                >
                  {card.title}
                </Typography>
                {card.subtitle && (
                  <Typography
                    sx={{
                      fontSize: subtitleFontSize ?? theme.typography.body2.fontSize,
                      color: subtitleColor ?? theme.palette.text.secondary,
                      mt: 0.5,
                    }}
                  >
                    {card.subtitle}
                  </Typography>
                )}
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default InfoCardGrid;
