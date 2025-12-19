import { Avatar, Box, Typography } from '@mui/material';
import { Stack, useTheme } from '@mui/system';
import TiltedChips from '../molecule/TiltedChips';
import { SolarDoubleAltArrowDownBoldDuotone } from '../../Iconify/SolarDoubleAltArrowDownBoldDuotone';

type TransferProboblityCardProps = {
fromTitle ?: string;
fromSubTitle ?: string;
fromImage ?: string;
fromRole ?: string;
toTitle ?: string;
toSubTitle ?: string;
toImage ?: string;
toRole ?: string;
}
type usedCardProps = {
    title ?: string;
    subTitle ?: string;
    image ?: string;
    role ?: string;
}
const UsedCard =({title ,subTitle ,image ,role}:usedCardProps)=>{
    const theme = useTheme();
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: 2,
        }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" width="100%">
                
                <Stack direction="row" alignItems="center" justifyContent="center">
                <Avatar src={image} sx={{width: 56,height: 56}} />
                <Stack direction="column" alignItems="start" justifyContent="center" ml={2}>
                    <Typography variant="h6" fontWeight={700}>{title}</Typography>
                    <Typography variant="body2" fontWeight={500} color={theme.palette.grey[600]}>{subTitle}</Typography>
                    </Stack>
                </Stack>
            </Stack>
            <TiltedChips title={role} color={theme.palette.primary.main}/>
        </Box>
    )
}
const TransferProboblityCard = ({fromTitle,fromSubTitle,fromImage,fromRole,toTitle,toSubTitle,toImage,toRole}:TransferProboblityCardProps) => {
    const theme = useTheme();
  return (
    <Box sx={{
        display: 'flex',
        backgroundColor: (theme) => theme.palette.background.paper,
        mt: 2,
        width: '100%',
        borderRadius: '12px',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    }}>
        <UsedCard title={fromTitle} subTitle={fromSubTitle} image={fromImage} role={fromRole} />    
        <Box sx={{width: '100%',justifyContent: 'center',alignItems: 'center',display: 'flex',height: '74px',backgroundColor:theme.palette.primary.main}} >
            <SolarDoubleAltArrowDownBoldDuotone color={theme.palette.common.white} width={40} height={40}/>
        </Box>
        <UsedCard title={toTitle} subTitle={toSubTitle} image={toImage} role={toRole} />
    </Box>
  )
}

export default TransferProboblityCard