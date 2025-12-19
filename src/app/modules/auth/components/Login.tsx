import { useState } from 'react';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '../core/Auth';
import { Box, Button, TextField, Typography,useTheme, Paper, Alert, CircularProgress, Link as MuiLink, Grid } from '@mui/material';
import { yupErrorsConstant } from '../../../constants/YupErrors';
import { alpha, Stack, useMediaQuery } from '@mui/system';
import IconButtonWithText from '../../../components/molecule/IconButtonWithText';
import { SolarRunningBold } from '../../../Iconify/SolarRunningBold';
import { SolarUserHandUp } from '../../../Iconify/SolarUserHandUp';
import { SolarUserHands } from '../../../Iconify/SolarUserHands';
import { SolarNotesBold } from '../../../Iconify/SolarNotesBold';
import { SolarBuilding } from '../../../Iconify/SolarBuilding';
import Countdown from 'react-countdown';
import OtpInput from 'react-otp-input';
import TextfieldComponent from '../../../components/molecule/FormComponents/TextfieldComponent';
import { RoleType } from '../../../types/Auth/Role.type';
import { LoginType } from '../../../types/Auth/Login.type';
import ApiService from '../../../services/ApiService';
import { RegisterType } from '../../../types/Auth/Register.type';
import toast from 'react-hot-toast';
import { ConfirmSmsType } from '../../../types/Auth/ConfirmSms.type';
import { getTypographyStyle } from '../../../../_metronic/partials/layout/theme-mode/styled/Common.styles';
import { LoadingButton } from '@mui/lab';
import { useConfirmSms, useLogin, useRegister } from '../../../services/Auth/query';

const createSchema = (mode: 'registration' | 'login' | 'otp') => {
  const baseSchema = {
    id_code: yup.string(),
    phone: yup.string(),
    otp: yup.string(),
  };

  if (mode === 'registration') {
    return yup.object().shape({
      id_code: yup.string().required(yupErrorsConstant.required),
      phone: yup
        .string()
        .matches(/^09\d{9}$/, yupErrorsConstant.phone)
        .required(yupErrorsConstant.required),
      otp: yup.string(),
    });
  }
  if (mode === 'login') {
    return yup.object().shape({
      id_code: yup.string(),
      phone: yup
        .string()
        .matches(/^09\d{9}$/, yupErrorsConstant.phone)
        .required(yupErrorsConstant.required),
      otp: yup.string(),
    });
  }

  if (mode === 'otp') {
    return yup.object().shape({
      id_code: yup.string(),
      phone: yup.string(),
      otp: yup.string().length(6, yupErrorsConstant.stringMin(6)).required(yupErrorsConstant.required),
    });
  }

  return yup.object().shape(baseSchema);
};

type FormData = {
  id_code?: string;
  phone?: string;
  otp?: string;
};
const convertPersianToEnglish = (value: string) => {
  const persianNumbers = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g];
  const arabicNumbers = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g];

  let convertedValue = value;
  for (let i = 0; i < 10; i++) {
    convertedValue = convertedValue.replace(persianNumbers[i], i.toString());
    convertedValue = convertedValue.replace(arabicNumbers[i], i.toString());
  }
  return convertedValue;
};
export function Login() {
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleType>('PLAYER');
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isOtpMode, setIsOtpMode] = useState(false);
  const [otpTimer, setOtpTimer] = useState<number | null>(null);
  const [loginFieldForResend, setLoginFieldForResend] = useState<string>('');
  const [showResendButton, setShowResendButton] = useState(false);
  const [uuid, setUuid] = useState<string>('');
  const { mutate: login, isPending: isLoginPending } = useLogin();
  const { mutate: register, isPending: isRegisterPending } = useRegister();
  const { mutate: confirmSms, isPending: isConfirmSmsPending } = useConfirmSms();
  const { saveUser } = useAuth();
  const roles = [
    {
      key: 'PLAYER',
      label: 'بازیکن',
      icon: <SolarRunningBold />,
      images: ['/media/images/LoginPageMalePlayer.bmp', '/media/images/LoginPageFemalePlayer.bmp'],
    },
    {
      key: 'COACH',
      label: 'مربی',
      icon: <SolarUserHandUp />,
      images: ['/media/images/MaleCoach.bmp', '/media/images/FemaleCoach.bmp'],
    },
    {
      key: 'REFEREE',
      label: 'داور',
      icon: <SolarNotesBold />,
      images: ['/media/images/MaleReferee.bmp', '/media/images/FemaleReferee.bmp'],
    },
    {
      key: 'TECHNICAL_SUPERVISOR',
      label: 'ناظر فنی',
      icon: <SolarUserHands />,
      images: ['/media/images/MaleSuperviser.bmp', '/media/images/FemaleSuperviser.bmp'],
    },
    {
      key: 'CLUB',
      label: 'باشگاه',
      icon: <SolarBuilding />,
      images: ['/media/images/Gym.bmp'],
    },
    {
      key: 'BOARD_MANAGER',
      label: 'مدیر استان',
      icon: <SolarBuilding />,
      images: ['/media/images/Man.png'],
    },
    {
      key: 'CITY_BOARD_MANAGER',
      label: 'مدیر شهرستان',
      icon: <SolarBuilding />,
      images: ['/media/images/Fem.png'],
    },
  ];

  const currentRole = roles.find((role) => role.key === selectedRole);
  const currentImages = currentRole?.images || [];

  const getCurrentSchema = () => {
    if (isOtpMode) return createSchema('otp');
    if (isLoginMode) return createSchema('login');
    return createSchema('registration');
  };

  const defaultValues = {
    id_code: '',
    phone: '',
    otp: '',
  };
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(getCurrentSchema()),
    defaultValues: defaultValues,
    mode: 'onChange',
  });

  const watchedValues = watch();

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    reset();
  };

  const startOtpTimer = () => {
    setOtpTimer(Date.now() + 2 * 60 * 1000); // 2 minutes
    setShowResendButton(false);
  };

  const handleResendCode = async () => {    
    if (isLoginMode) {
      const dataToSentForLogin: LoginType = {
        login_field: getValues().phone || '',
        role: selectedRole,
      };
      login(dataToSentForLogin,{
        onSuccess: () => {
            startOtpTimer();
        }
      });
     
    } else {
      const dataToSentForRegister: RegisterType = {
        login_field: getValues().id_code || '',
        mobile_number: watchedValues.phone || '',
        role: selectedRole,
      };
      register(dataToSentForRegister,{
        onSuccess: () => {
          setIsOtpMode(true);
          startOtpTimer();
        }
      });
      
    }
  };

  const handleEditPhone = () => {
    setIsOtpMode(false);
    setOtpTimer(null);
    setShowResendButton(false);
    setValue('otp', '');
  };

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      if (isLoginMode) {
        const dataToSentForLogin: LoginType = {
          login_field: data.phone || '',
          role: selectedRole,
        };
        login(dataToSentForLogin,{
          onSuccess: (response) => {
            setUuid(response.data.data.uuid);          
          setIsOtpMode(true);
          startOtpTimer();
          }
        });
      } else {
        const dataToSentForRegister: RegisterType = {
          role: selectedRole,
          login_field: data.id_code || '',
          mobile_number: data.phone || '',
        };
        register(dataToSentForRegister,{
          onSuccess: (response) => {
            setUuid(response.data.data.uuid);
            setIsOtpMode(true);
            setLoginFieldForResend(response.data.data.login_field || '');
            startOtpTimer();
          }
        });

      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitOtp = async (data: FormData) => {
    setLoading(true);
    const dataToSentForLogin: ConfirmSmsType = {
      uuid: uuid || '',
      sms_code: data.otp || '',
      role: selectedRole as RoleType,
    };
      confirmSms(dataToSentForLogin,{
        onSuccess: async (response) => {
          localStorage.setItem('token', response.data.data.access);
          localStorage.setItem('refreshToken', response.data.data.refresh);
          toast.success('خوش آمدید');
          const userLoggedResponse = await ApiService.AuthServices.getLoggedUser();
          saveUser(userLoggedResponse.data.data);
          setLoading(false);
        },
        onError: () => {
          setLoading(false);
        }
      });
   
  };
  const isLg = useMediaQuery('(min-width: 1201px)');
 
  const theme = useTheme()
  return (
    <Box justifyContent={'center'} display={'flex'} sx={{ width: '100%', height: '100vh' ,bgcolor:(theme)=> alpha(theme.palette.primary.light ,0.2)}}>


      <Grid container spacing={2} alignItems="center" height={'100vh'} sx={{ minHeight: { xs: 'auto', md: '100vh' } }} >
        {/* Main content Grid */}
        <Grid item xs={12} sm={12} md={12} lg={6} sx={{display: 'flex',justifyContent: { xs: 'center', lg: 'end' },alignItems: 'center', py: { xs: 2, md: 0 }}}>
          <Paper
            sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: '12px', height: { xs :'709px' }, maxWidth: {xs:'500px',lg:'556px'},
              m: { xs: 2, sm: 2, md: 3,lg:0 }, 
              p: { xs: 3, sm: 7 ,lg:7}, 
            }}
          >
            {/* Logo */}
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
              <Box
                component="img"
                src="/media/images/logo.bmp"
                alt="ZVB Logo"
                sx={{
                  maxWidth: { xs: '80px', sm: '100px', md: '120px' }, 
                  height: 'auto',
                  borderRadius: '50%',
                }}
              />
            </Box>

            {/* Title */}
            <Typography
              style={getTypographyStyle('h4','EXTRABOLD')}
              sx={{
                mb: 4,
                fontWeight: 800,
                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' }, 
                textAlign: 'center',
                lineHeight: 1.5,
              }}
            >
              {isOtpMode
                ? 'کد یکبار مصرف'
                : isLoginMode
                  ? 'ورود به پرتال سازمانی هیأت والیبال استان زنجان'
                  : 'ثبت نام در پرتال سازمانی هیأت والیبال استان زنجان'}
            </Typography>

            <Stack direction="column" alignItems="center" sx={{ width: '100%' }}>
              {/* Role Selection */}
              {!isOtpMode && (
                <Grid container spacing={1} sx={{ mb:4 ,justifyItems:'center',alignContent:'center',justifyContent:{sm:'center'}, alignItems:'center' }}>
                  {roles.map((role) => {
                    if (!isLoginMode && (role.key === 'CITY_BOARD_MANAGER' || role.key === 'BOARD_MANAGER')) {
                      return null;
                    } else {
                      return (
                        <Grid item xs={3} sm={2} md={2.3} key={role.key} sx={{ display: 'flex', justifyContent: 'center',alignItems:'center' }}>
                          <IconButtonWithText
                            icon={role.icon}
                            text={role.label}
                            height={{ xs: '60px', sm: '70px', md: '70px',lg:'80px' } as any}
                            width={{ xs: '60px', sm: '70px', md: '70px', lg:'80px ' } as any}
                            onClick={() => setSelectedRole(role.key as RoleType)}
                            variant={selectedRole === role.key ? 'contained' : 'outlined'}
                            color={selectedRole === role.key ? 'error' : 'secondary'}
                            sx={{
                              backgroundColor: selectedRole === role.key ? '#ff9800' : '#f5f5f5',
                              color: selectedRole === role.key ? 'white' : '#717171',
                              border: selectedRole === role.key ? 'none' : '1px solid #ddd',
                              width: '100%',
                              minWidth: { xs: '48px', sm: '60px' },
                              fontSize: { xs: '0.6rem', sm: '0.75rem' , lg :'0.875rem' }, // Responsive text
                              '&:hover': {
                                border: selectedRole === role.key ? 'none' : 'none',
                                color: selectedRole === role.key ? 'white' : '#white',
                                backgroundColor: selectedRole === role.key ?theme.palette.secondary.dark  : alpha(theme.palette.secondary.main,0.6) ,
                              },
                            }}
                          />
                        </Grid>
                      );
                    }
                  })}
                </Grid>
              )}

          
              {/* OTP Mode */}
              {isOtpMode && (
                <Stack spacing={1} sx={{ width: '100%', mt: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                   کد به شماره {watchedValues.phone || ''}  ارسال شد
                    </Typography>
                    <MuiLink
                      component="button"
                      variant="body2"
                      onClick={handleEditPhone}
                      sx={{
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        color: theme.palette.primary.main,
                        fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      }}
                    >
                      ویرایش شماره
                    </MuiLink>
                  </Box>
                </Stack>
              )}

              {/* Form */}
              <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1, width: '100%' }}>
                {isOtpMode ? (
                  <Box sx={{ mt: 2, mb:5, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Controller
                      name="otp"
                      control={control}
                      render={({ field }) => (
                        <OtpInput

                          value={convertPersianToEnglish(field.value)}
                          onChange={(value) => {
                            const convertedValue = convertPersianToEnglish(value || '');
                            field.onChange(convertedValue);  
                          }}
                          numInputs={6}
                          shouldAutoFocus
                          
                          containerStyle={{ direction: 'ltr', justifyContent: 'center' }}
                          renderInput={(props) => (
                            <TextField
                              inputProps={{
                                ...props,
                                style: {
                                  textAlign: 'center',
                                  fontSize: { xs: '16px', sm: '20px' } as any, // Responsive font size
                                  width: { xs: '40px', sm: '56px' } as any, // Responsive input size
                                  height: { xs: '40px', sm: '56px' } as any,
                                },
                                
                              }}
                              sx={{
                                m: { xs: '4px', sm: '8px' }, // Responsive margin
                                width: { xs: '40px', sm: '56px' },
                                '& .MuiOutlinedInput-root': {
                                  borderRadius: '12px',
                                },
                              }}
                            />
                          )}
                        />
                      )}
                    />
                    {errors.otp && (
                      <Typography variant="caption" color="error" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                        {errors.otp.message}
                      </Typography>
                    )}
                    <Box sx={{ mt: 2, textAlign: 'center' }}>
                      {otpTimer && !showResendButton ? (
                        <Typography variant="body2" sx={{ color: '#666', fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                          <Countdown
                            date={otpTimer}
                            onComplete={() => setShowResendButton(true)}
                            renderer={({ minutes, seconds }) => (
                              <span>
                                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')} مانده تا ارسال مجدد کد
                              </span>
                            )}
                          />
                        </Typography>
                      ) : showResendButton ? (
                        <MuiLink
                          component="button"
                          variant="body2"
                          onClick={handleResendCode}
                          sx={{
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            color: theme.palette.primary.main,
                            fontSize: { xs: '0.75rem', sm: '0.875rem' },
                          }}
                        >
                          ارسال مجدد کد
                        </MuiLink>
                      ) : null}
                    </Box>
                  </Box>
                ) : (
                  <>
                    {!isLoginMode && (
                      <TextfieldComponent
                        sx={{ mb: 2 }}
                        control={control}
                        controllerName="id_code"
                        label={currentRole.key === 'CLUB' ? 'شماره مجوز' : 'کد ملی'}
                      />
                    )}
                    <TextfieldComponent control={control} controllerName="phone" label="شماره تلفن" sx={{ mb: 5}} />
                  </>
                )}

                <LoadingButton
                  fullWidth
                  variant="contained"
                  color='primary'
                  sx={{
                    mt: 2,
                    mb: 1,
                    py: { xs: 1, sm: 1.5 }, 
                  }}
                  loading ={loading}
                  disabled={isSubmitting || !isValid}
                  onClick={isOtpMode ? handleSubmit(handleSubmitOtp) : handleSubmit(onSubmit)}
                >
                  {
                  loading?<CircularProgress sx={{color:'white'}} /> :
                  isOtpMode ? 
                  <Typography style={getTypographyStyle('body1','BOLD')} color={'white'}>تأیید و ادامه</Typography> : 
                  isLoginMode ?  
                  <Typography style={getTypographyStyle('body1','BOLD')} color={'white'}>ورود </Typography>
                  :  
                  <Typography style={getTypographyStyle('body1','BOLD')} color={'white'}>ثبت نام</Typography>}
                </LoadingButton>
              </Box>

              {!isOtpMode && (
                <Typography sx={{ mt: 2, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                  {isLoginMode ? 'حساب کاربری ندارید؟ ' : 'قبلا ثبت نام کرده‌اید؟ '}
                  <MuiLink
                    component="button"
                    variant="body2"
                    onClick={toggleMode}
                    sx={{
                      textDecoration: 'none',
                      fontWeight: 'bold',
                      color: theme.palette.primary.main,
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                    }}
                  >
                    {isLoginMode ? 'ثبت نام کنید' : 'وارد شوید'}
                  </MuiLink>
                </Typography>
              )}
            </Stack>
          </Paper>
        </Grid>

        {/* Secondary Image Grid (visible only on larger screens) */}
        {isLg && (
          <Grid item md={12} lg={6}
            sx={{
              display: { xs: 'none', md: 'flex' }, // Hide on small screens
              justifyContent: 'start',
              alignItems: 'center',
            }}
          >
            {isOtpMode ? (
              <Box
                display={'flex'}
                justifyContent={'start'}
                alignItems={'center'}
                component="img"
                src="/media/images/Ball.bmp"
                alt="Volleyball Ball"
                sx={{
                  objectFit: 'cover',
                  borderRadius:'12px',
                  height: '709px' , 
                  width: '556px',
                
                }}
              />
            ) : currentImages.length === 1 ? (
              <Box
                component="img"
                display={'flex'}
                justifyContent={'start'}
                alignItems={'center'}
                src={currentImages[0]}
                alt={`${currentRole?.label} Image`}
                sx={{
                  objectFit: 'cover',
                  borderRadius:'12px',
                  height: '709px',
                  width: '556px',
                }}
              />
            ) : (
              <Stack
                direction="column"
                spacing={2}
                sx={{ height: '709px', width: '556px', justifyContent: 'center', alignItems: 'start', p: 0}}
              >
                {currentImages.map((image, index) => (
                  <Box
                    display={'flex'}
                    justifyContent={'space-between'}
                    borderRadius={'12px'}
                    alignItems={'center'}
                    key={index}
                    component="img"
                    src={image}
                    alt={`${currentRole?.label} Image ${index + 1}`}
                    sx={{
                      objectFit: 'cover',
                      height: '346.5px', 
                      width: '556px',
                    }}
                  />
                ))}
              </Stack>
            )}
          </Grid>
        )}
      </Grid>


    </Box>
  );
}
