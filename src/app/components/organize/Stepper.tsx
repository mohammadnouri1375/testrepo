import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Typography,
  StepIconProps,
  StepConnector,
  stepConnectorClasses,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { getTypographyStyle } from '../../../_metronic/partials/layout/theme-mode/styled/Common.styles';
import { utils } from '../../utils/Formatter';
import { styled } from '@mui/material/styles';
import { SolarCheckCircleBoldDuotone } from '../../Iconify/SolarCheckCircleBoldDuotone';
import { SolarCloseCircleLineDuotone } from '../../Iconify/SolarCloseCircleLineDuotone';
import { StepsType } from '../../types/ProfileInfo/GeneralProfileInfo.type';


type CustomStepperProps = {
  steps: StepsType;
  activeStep: number;
};

const CustomStepIcon = (props: StepIconProps & { circleSize?: number, isRejected?: boolean }) => {
  const { active, completed, circleSize = 24, isRejected = false } = props;

  return (
    <Box
      sx={{
        width: circleSize,
        height: circleSize,
        borderRadius: '50%',
        backgroundColor: completed ? 'success.main' : isRejected ? 'error.main' : active ? 'secondary.main'  : 'grey.400',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: circleSize * 0.45,
        fontWeight: 'bold',
        fontFamily: 'IRANSansX',
      }}
    >
      {completed ? <SolarCheckCircleBoldDuotone /> : isRejected ? <SolarCloseCircleLineDuotone /> : utils.toFarsiNumber(props.icon as number)}
    </Box>
  );
};

const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 12,
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: theme.palette.grey[300],
    borderRadius: 1,
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.success.main,
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.success.main,
  },
}));

const CustomStepper = ({ steps, activeStep }: CustomStepperProps) => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'));

  const circleSize = isMdDown ? 32 : 40;

  return (
    <Box sx={{ width: '100%', direction: 'rtl' }}>
      <Stepper activeStep={activeStep} dir="rtl" alternativeLabel={isMdDown} connector={<CustomConnector />}>
        {steps.map((step, index) => (
          <Step key={step.label} completed={index < activeStep}>
            <StepLabel StepIconComponent={(props) => <CustomStepIcon {...props} circleSize={circleSize} isRejected={step.isRejected} />}>
              <Typography
                sx={{
                  ...getTypographyStyle('body1', 'MEDIUM'),
                  textAlign: 'center',
                  fontSize: {
                    xs: '0.7rem',
                    sm: '0.8rem',
                    md: '0.9rem',
                    lg: '1rem',
                  },
                  whiteSpace: 'normal',
                }}
              >
                {step.label}
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default CustomStepper;
