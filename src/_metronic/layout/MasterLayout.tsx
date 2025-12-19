import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Box, Container, useTheme, useMediaQuery, Drawer, useScrollTrigger, Fab, Zoom } from '@mui/material';
import { KeyboardArrowUp as KeyboardArrowUpIcon, Settings as SettingsIcon } from '@mui/icons-material';
import { HeaderWrapper } from './components/header';
import { Sidebar } from './components/sidebar';
import { PageDataProvider, useLayout } from './core';
import { reInitMenu } from '../helpers';
import { useLayoutConfig } from './core/useLayoutConfig';


function ScrollToTop(props: { children: React.ReactElement }) {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Zoom in={trigger}>
      <Box onClick={handleClick} role="presentation" sx={{ position: 'fixed', bottom: 16, right: 16, zIndex: 1000 }}>
        {children}
      </Box>
    </Zoom>
  );
}

const MasterLayoutContent = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { config: layoutConfig } = useLayout();
  const { config, setHeaderVisibility } = useLayoutConfig();
  
  // Get collapsed state from layout config (only for desktop)
  const isCollapsed = isMobile ? false : (layoutConfig.app?.sidebar?.default?.minimize?.desktop?.default ?? false);
  const [mobileOpen, setMobileOpen] = React.useState(false); // Always start closed on mobile
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  // Check if current route should hide sidebar

  useEffect(() => {
    reInitMenu();
  }, [location.key]);

  useEffect(() => {
    if (isMobile) {
      setHeaderVisibility(true);
    } else {
      setHeaderVisibility(true); //flse
    }
  }, [isMobile]);
  // useEffect(() => {
  //   setHeaderVisibility(true);
  // }, [setHeaderVisibility]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSettingsToggle = () => {
    setSettingsOpen(!settingsOpen);
  };

  // Defensive check to ensure config is properly initialized
  if (!config) {
    return <div>Loading...</div>;
  }

  return (
    <PageDataProvider>
      <Box sx={{ display: 'flex',backgroundColor: config.content.backgroundColor }}>
        {/* Header */}
        <HeaderWrapper onMobileMenuToggle={handleDrawerToggle} />

        {/* Sidebar */}
        {config.sidebar.display && (
          <Box
            component="nav"
            sx={{
              width: {
                md: isCollapsed ? config.sidebar.collapsedWidth : config.sidebar.width,
              },
              flexShrink: { md: 0 },
              display: { xs: 'none', md: 'block' },
              transition: config.animation.enableTransitions
                ? theme.transitions.create('width', {
                    easing: theme.transitions.easing.sharp,
                    duration: config.animation.duration,
                  })
                : 'none',
            }}
          >
            <Sidebar />
          </Box>
        )}

        {/* Mobile Sidebar */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: config.sidebar.width,
              backgroundColor: 'transparent',
              border: 'none',
              boxShadow: 'none',
              pt: `${config.header.height}px`, // Add padding top equal to header height
            },
          }}
        >
          <Sidebar />
        </Drawer>

        {/* Main content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: {
              xs: '100%', // Full width on mobile
              md: config.sidebar.display ? `calc(100% - ${isCollapsed ? config.sidebar.collapsedWidth : config.sidebar.width}px)` : '100%',
            },
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            overflowX: 'hidden', // Prevent horizontal scroll
            transition: config.animation.enableTransitions
              ? theme.transitions.create('width', {
                  easing: theme.transitions.easing.sharp,
                  duration: config.animation.duration,
                })
              : 'none',
            pt: {
              xs: `${config.header.height}px`, // Add padding top for fixed header on mobile
              md: 0,
            },
          }}
        >
          {/* Toolbar spacer */}
          {/* {config.header.display && <Toolbar />} */}

          {/* Content area */}
          <Box
            sx={{
              flexGrow: 0,
              display: 'flex',
              flexDirection: 'column',
              minHeight: config.header.display ? `calc(100vh - ${config.header.height}px)` : '100vh',
              pt: { 
                xs: 1, // Small padding on mobile
                sm: config.content.padding.top 
              },
              pb: { 
                xs: 1, // Small padding on mobile
                sm: config.content.padding.bottom 
              },
              pl: { 
                xs: 1, // Small padding on mobile
                sm: config.content.padding.left 
              },
              pr: { 
                xs: 1, // Small padding on mobile
                sm: config.content.padding.right 
              },
              overflowX: 'hidden', // Prevent horizontal scroll
            }}
          >
            {/* Main content */}
              <Container
                maxWidth={config.content.maxWidth === 'fluid' ? false : config.content.maxWidth}
                sx={{
                  mt: isMobile ? 2 : 0,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  px: { xs: 1, sm: 2, md: 3 }, // Responsive padding
                  overflowX: 'hidden', // Prevent horizontal scroll
                  overflowY: 'auto', // Enable vertical scrolling so position: sticky can work
                }}
              >
                  <Outlet />
              </Container>

            {/* Footer */}
            {/* {config.footer.display && <FooterWrapper />} */}
          </Box>
        </Box>

        {/* Scroll to top button */}
        <ScrollToTop>
          <Fab color="primary" size="small" aria-label="scroll back to top">
            <KeyboardArrowUpIcon />
          </Fab>
        </ScrollToTop>
        {/* Layout Settings */}
        {/* <LayoutSettings open={settingsOpen} onClose={handleSettingsToggle} /> */}

        {/* Additional components */}
        {/* <ActivityDrawer /> */}
        {/* <RightToolbar /> */}
        {/* <DrawerMessenger /> */}
        {/* <InviteUsers /> */}
        {/* <UpgradePlan /> */}
      </Box>
    </PageDataProvider>
  );
};

const MasterLayout = () => {
  return <MasterLayoutContent />;
};


export { MasterLayout };