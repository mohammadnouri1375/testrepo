import { ThemeModeType } from '../ThemeModeProvider';
import { commonStyles, lighten } from './Common.styles';
import { COLORS } from './constants';

export const getAccordionStyles = (themeMode: ThemeModeType) => ({
  MuiAccordion: {
    styleOverrides: {
      root: {
        overflow: 'hidden',
        boxShadow: '0px 4px 4px -4px rgba(43, 92, 171, 0.05)',
        backgroundColor: themeMode === 'dark' ? COLORS.GREY[900] : COLORS.COMMON.WHITE,
        color: themeMode === 'dark' ? COLORS.GREY[100] : COLORS.GREY[700],
        '&:before': { display: 'none' },
      },
      rounded: {
        borderRadius: '12px !important',
      },
    },
  },
  MuiAccordionSummary: {
    styleOverrides: {
      root: {
        backgroundColor: themeMode === 'dark' ? COLORS.GREY[800] : COLORS.COMMON.WHITE,
        color: themeMode === 'dark' ? COLORS.GREY[100] : COLORS.GREY[700],
        minHeight: '88px',
        height: '88px',
        transition: 'none',
        '&.Mui-expanded': {
          minHeight: '88px',
          height: '88px',
          transition: 'none',
        },
        '& .MuiAccordionSummary-content': {
          transition: 'none',
          '&.Mui-expanded': {
            transition: 'none',
          },
        },
        '& .MuiAccordionSummary-expandIconWrapper': {
          color: themeMode === 'dark' ? COLORS.GREY[200] : COLORS.GREY[700],
          transition: 'none',
        },
      },
    },
  },
  MuiAccordionDetails: {
    styleOverrides: {
      root: {
        backgroundColor: themeMode === 'dark' ? COLORS.GREY[900] : COLORS.COMMON.WHITE,
        color: themeMode === 'dark' ? COLORS.GREY[100] : COLORS.GREY[700],
      },
    },
  },
});
