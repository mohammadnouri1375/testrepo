import { Box, Typography, Breadcrumbs, Link, Divider, useTheme } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { useLayout } from '../../../core'
import { usePageData, MuiBreadcrumbs } from '../../../core/PageData'

const PageTitle = () => {
  const {pageTitle, pageDescription, pageBreadcrumbs} = usePageData()
  const {config, classes, theme: layoutTheme} = useLayout()
  const theme = useTheme()
  const appPageTitleDirection = config.app?.pageTitle?.direction

  if (!config.app?.pageTitle?.display) {
    return null
  }

  return (
    <Box
      id='kt_page_title'
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: appPageTitleDirection === 'column' ? 'flex-start' : 'center',
        flexDirection: appPageTitleDirection === 'column' ? 'column' : 'row',
        gap: 2,
        py: 2,
        px: 3,
        backgroundColor: 'background.paper',
        borderRadius: 2,
        mb: 2,
        border: 1,
        borderColor: 'divider',
      }}
    >
      {/* Page Title */}
      {pageTitle && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: appPageTitleDirection === 'column' ? 'column' : 'row',
            alignItems: appPageTitleDirection === 'column' ? 'flex-start' : 'center',
            gap: appPageTitleDirection === 'row' ? 2 : 1,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
            }}
          >
            {pageTitle}
          </Typography>

          {/* Page Description */}
          {pageDescription && config.app?.pageTitle?.description && (
            <>
              {appPageTitleDirection === 'row' && (
                <Divider 
                  orientation="vertical" 
                  flexItem 
                  sx={{ 
                    height: 24,
                    borderColor: 'divider'
                  }} 
                />
              )}
              <Typography
                variant="body1"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  ...(appPageTitleDirection === 'column' && {
                    pt: 1,
                  }),
                }}
              >
                {pageDescription}
              </Typography>
            </>
          )}
        </Box>
      )}

      {/* Breadcrumbs */}
      {pageBreadcrumbs && 
        pageBreadcrumbs.length > 0 && 
        config.app?.pageTitle?.breadCrumb && (
          <>
            {appPageTitleDirection === 'row' && (
              <Divider 
                orientation="vertical" 
                flexItem 
                sx={{ 
                  height: 24,
                  borderColor: 'divider'
                }} 
              />
            )}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center',
              ...(appPageTitleDirection === 'column' && {
                mt: 1,
              }),
            }}>
              <Breadcrumbs
                aria-label="breadcrumb"
                separator="›"
                sx={{
                  '& .MuiBreadcrumbs-separator': {
                    color: 'text.secondary',
                    fontSize: '0.875rem',
                  },
                }}
              >
                {pageBreadcrumbs.map((item, index) => (
                  <Box key={`${item.path}${index}`}>
                    {!item.isSeparator ? (
                      <Link
                        component={RouterLink}
                        to={item.path}
                        sx={{
                          color: item.isActive ? 'primary.main' : 'text.secondary',
                          textDecoration: 'none',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          '&:hover': {
                            color: 'primary.main',
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {item.title}
                      </Link>
                    ) : (
                      <Box
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          backgroundColor: 'text.secondary',
                        }}
                      />
                    )}
                  </Box>
                ))}
                {pageTitle && (
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.primary',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                    }}
                  >
                    {pageTitle}
                  </Typography>
                )}
              </Breadcrumbs>
            </Box>
          </>
        )}
    </Box>
  )
}

export {PageTitle}
