import { Box, Divider, Grid, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import { DotIcon } from '../../Iconify/DotIcon';
import SquareImageRenderer from '../molecule/SquareImageRenderer';
type IdentityDocumentsCardProps = {
  title: string;
  personal_photo: string;
  identity_card_photo: string;
  identity_certificate_photo: string;
  identity_certificate_description_photo: string;
};
const IdentityDocumentsCard = ({
  title,
  personal_photo,
  identity_card_photo,
  identity_certificate_photo,
  identity_certificate_description_photo,
}: IdentityDocumentsCardProps) => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'));
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        justifyContent: 'space-between',
        width: '100%',
        borderRadius: '12px',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
    >
      <Typography variant="h6" fontWeight={700} p="16px" pb={0}>
        {title}
      </Typography>
      <Divider sx={{ width: '100%', my: 1 }} />
      <Grid container spacing={2} p="16px">
        <Grid item xs={12} sm={6} md={6} lg={3} xl={2} justifyContent="start">
          <Stack direction="column" alignItems={isMdDown ? 'center' : 'start'} gap={2} justifyContent="space-between" width="100%">
            <Stack direction="row" alignItems="center" justifyContent={isMdDown ? 'center' : 'start'} width="100%">
              <DotIcon color={theme.palette.primary.main} />
              <Typography variant="body1" fontWeight={400} color={(theme) => theme.palette.grey[600]}>
                {'عکس پرسنلی'}
              </Typography>
            </Stack>
            <SquareImageRenderer src={personal_photo} width="219px" height="150px" borderRadius="12px" />
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={3} xl={2} justifyContent="start">
          <Stack direction="column" alignItems={isMdDown ? 'center' : 'start'} gap={2} justifyContent="space-between" width="100%">
            <Stack direction="row" alignItems="center" justifyContent={isMdDown ? 'center' : 'start'} width="100%">
              <DotIcon color={theme.palette.primary.main} />
              <Typography variant="body1" fontWeight={400} color={(theme) => theme.palette.grey[600]}>
                {'کارت ملی'}
              </Typography>
            </Stack>

            <SquareImageRenderer src={identity_card_photo} width="219px" height="150px" borderRadius="12px" />
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={3} xl={2} justifyContent="start">
          <Stack direction="column" alignItems={isMdDown ? 'center' : 'start'} gap={2} justifyContent="space-between" width="100%">
            <Stack direction="row" alignItems="center" justifyContent={isMdDown ? 'center' : 'start'} width="100%">
              <DotIcon color={theme.palette.primary.main} />
              <Typography variant="body1" fontWeight={400} color={(theme) => theme.palette.grey[600]}>
                {'صفحه اول شناسنامه'}
              </Typography>
            </Stack>

            <SquareImageRenderer src={identity_certificate_photo} width="219px" height="150px" borderRadius="12px" />
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6} md={6} lg={3} xl={2} justifyContent="start">
          <Stack direction="column" alignItems={isMdDown ? 'center' : 'start'} gap={2} justifyContent="space-between" width="100%">
            <Stack direction="row" alignItems="center" justifyContent={isMdDown ? 'center' : 'start'} width="100%">
              <DotIcon color={theme.palette.primary.main} />
              <Typography variant="body1" fontWeight={400} color={(theme) => theme.palette.grey[600]}>
                {'صفحه توضیحات شناسنامه'}
              </Typography>
            </Stack>

            <SquareImageRenderer src={identity_certificate_description_photo} width="219px" height="150px" borderRadius="12px" />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default IdentityDocumentsCard;
