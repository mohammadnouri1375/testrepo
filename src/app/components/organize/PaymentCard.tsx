import React from 'react';
import { Box, Divider, Stack, SxProps, Theme, Typography, useTheme } from '@mui/material';

export interface PaymentCardProps {
  /** Payment status: 'success' | 'failed' | 'pending' */
  status?: 'success' | 'failed' | 'pending';
  /** Amount to display */
  amount?: string;
  /** Custom label for the amount field */
  amountLabel?: string;
  /** Payment reference number */
  paymentNumber?: string;
  /** Payment date */
  paymentDate?: string;
  /** Amount paid (for completed payments) */
  paidAmount?: string;
  /** Show additional payment details */
  showDetails?: boolean;
  /** Custom image source */
  customImageSrc?: string;
  /** Custom image dimensions */
  imageWidth?: string | number;
  imageHeight?: string | number;
  /** Custom styling */
  sx?: SxProps<Theme>;
}

const PaymentCard: React.FC<PaymentCardProps> = ({
  status = 'pending',
  amount,
  amountLabel = 'مبلغ قابل پرداخت:',
  paymentNumber,
  paymentDate,
  paidAmount,
  showDetails = false,
  customImageSrc,
  imageWidth = '170px',
  imageHeight = '125px',
  sx = {},
}) => {
  const theme = useTheme();

  const getImageSrc = () => {
    if (customImageSrc) return customImageSrc;
    else {
    switch (status) {
      case 'success':
        return '/media/logos/Successfull-payment.svg';
      case 'failed':
        return '/media/logos/Unsuccessfull-payment.svg';
      case 'pending':
        return '/media/logos/vol-named.svg';
        default:
          return '/media/logos/Successfull-payment.svg';
      }
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.background.paper,
        borderRadius: '12px',
        ...sx,
      }}
    >
      <Box
        component={'img'}
        src={getImageSrc()}
        sx={{
          width: imageWidth,
          height: imageHeight,
          objectFit: 'fill',
        }}
      />

      <Divider sx={{ width: '100%', m: 2 }} />

      {amount && (
        <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%" px={2} pb={1.5}>
          <Typography variant="body1" color={theme.palette.grey[700]} fontWeight={500}>
            {amountLabel}
          </Typography>
          <Typography variant="body1" color={theme.palette.grey[900]} fontWeight={700}>
            {amount}
          </Typography>
        </Stack>
      )}

      {showDetails && (
        <>
          {paymentNumber && (
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%" px={2} pb={1.5}>
              <Typography variant="body1" color={theme.palette.grey[700]} fontWeight={400}>
                شماره پرداخت:
              </Typography>
              <Typography variant="body1" color={theme.palette.grey[900]} fontWeight={600}>
                {paymentNumber}
              </Typography>
            </Stack>
          )}

          {paymentDate && (
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%" px={2} pb={1.5}>
              <Typography variant="body1" color={theme.palette.grey[700]} fontWeight={400}>
                تاریخ و ساعت پرداخت:
              </Typography>
              <Typography variant="body1" color={theme.palette.grey[900]} fontWeight={600}>
                {paymentDate}
              </Typography>
            </Stack>
          )}

          {paidAmount && (
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%" px={2} pb={1.5}>
              <Typography variant="body1" color={theme.palette.grey[700]} fontWeight={400}>
                مبلغ پرداخت شده:
              </Typography>
              <Typography variant="body1" color={theme.palette.grey[900]} fontWeight={600}>
                {paidAmount}
              </Typography>
            </Stack>
          )}
        </>
      )}
    </Box>
  );
};

export default PaymentCard;
