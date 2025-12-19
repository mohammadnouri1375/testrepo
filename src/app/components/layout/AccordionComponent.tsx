import { Accordion, AccordionDetails, AccordionSummary, alpha, Box, Divider, SxProps, useTheme } from '@mui/material';
import { SolarRoundAltArrowDownBoldDuotone } from '../../Iconify/SolarRoundAltArrowDownBoldDuotone';

type CustomAccordionComponentProps = {
  accordionSummary: React.ReactNode;
  accordionContent: React.ReactNode;
  defaultExpanded?: boolean;
  direction?: 'rtl' | 'ltr';
  sx?: SxProps;
  summarySx?: SxProps;
};

export const CustomAccordionComponent = ({
  accordionSummary,
  accordionContent,
  defaultExpanded = false,
  direction = 'ltr',
  sx,
  summarySx,
}: CustomAccordionComponentProps) => {
  const theme = useTheme();
  return (
    <Accordion defaultExpanded={defaultExpanded} sx={sx}>
      <AccordionSummary
        sx={{
          flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
          ...summarySx,
        }}
        expandIcon={
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.2),
              borderRadius: '12px',
              '&:hover': {
                backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.3),
              },
            }}
          >
            <SolarRoundAltArrowDownBoldDuotone color={theme.palette.primary.main} style={{ width: '32px', height: '32px' }} />
          </Box>
        }
        color="primary"
        aria-controls="panel3-content"
        id="panel3-header"
      >
        {accordionSummary}
      </AccordionSummary>
      <Divider />
      <AccordionDetails>{accordionContent}</AccordionDetails>
    </Accordion>
  );
};