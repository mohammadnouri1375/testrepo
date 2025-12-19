import { Box, Container, useTheme, useMediaQuery } from '@mui/material'
import { ToolbarType, useLayout } from '../../core'
import { Toolbar } from './Toolbar'
import { PageTitleWrapper } from './page-title'

const ToolbarWrapper = () => {
  const { config, classes, theme: layoutTheme } = useLayout()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  
  if (!config.app?.toolbar?.display) {
    return null
  }

  const isPageTitleVisible = showPageTitle(
    config.app?.toolbar?.layout,
    config.app?.pageTitle?.display
  )

  return (
    <Box
      id='kt_app_toolbar'
      sx={{
        backgroundColor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        py: 2,
        px: 3,
        mb: 2,
        borderRadius: 2,
        ...(config?.app?.toolbar?.class && {
          // Apply any custom classes if needed
        })
      }}
    >
      <Container
        id='kt_app_toolbar_container'
        maxWidth={config.app?.toolbar?.container === 'fixed' ? 'xl' : false}
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'stretch', md: 'center' },
          justifyContent: 'space-between',
          gap: 2,
          px: { xs: 0, sm: 2 },
          ...(config.app?.toolbar?.container === 'fluid' && {
            maxWidth: 'none',
            px: { xs: 0, sm: 2, md: 3 }
          }),
          ...(config.app?.toolbar?.minimize?.enabled && {
            // Add minimize styles if needed
          })
        }}
      >
        {isPageTitleVisible && <PageTitleWrapper />}
        <Toolbar />
      </Container>
    </Box>
  )
}

const showPageTitle = (appToolbarLayout?: ToolbarType, appPageTitleDisplay?: boolean): boolean => {
  const viewsWithPageTitles = ['classic', 'reports', 'saas']
  if (!appToolbarLayout || !appPageTitleDisplay) {
    return false
  }

  return appPageTitleDisplay && viewsWithPageTitles.some((t) => t === appToolbarLayout)
}

export { ToolbarWrapper }
