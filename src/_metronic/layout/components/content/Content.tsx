import {useEffect} from 'react'
import {useLocation} from 'react-router'
import { Box, Container, useTheme, useMediaQuery } from '@mui/material'
import {useLayout} from '../../core'
import {DrawerComponent} from '../../../assets/ts/components'
import {WithChildren} from '../../../helpers'

const Content = ({children}: WithChildren) => {
  const {config, classes} = useLayout()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  
  useEffect(() => {
    DrawerComponent.hideAll()
  }, [location])

  const appContentContainer = config.app?.content?.container

  return (
    <Box
      id='kt_app_content'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
        backgroundColor: 'background.default',
        borderRadius: 2,
        m: 2,
        mt: 0,
        overflow: 'hidden',
        ...(config?.app?.content?.class && {
          // Apply any custom classes if needed
        })
      }}
    >
      {appContentContainer ? (
        <Container
          id='kt_app_content_container'
          maxWidth={appContentContainer === 'fixed' ? 'xl' : false}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            py: 2,
            px: { xs: 2, sm: 3 },
            ...(appContentContainer === 'fluid' && {
              maxWidth: 'none',
              px: { xs: 2, sm: 3, md: 4 }
            })
          }}
        >
          {children}
        </Container>
      ) : (
        <Box sx={{ flex: 1, p: 2 }}>
          {children}
        </Box>
      )}
    </Box>
  )
}

export {Content}
