import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box, Avatar, Menu, MenuItem, Divider, useTheme, useMediaQuery } from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../helpers';
import { useLayout } from '../../core';
import { useAuth } from '../../../../app/modules/auth';
import { useLayoutConfig } from '../../core/useLayoutConfig';
import { ThemeModeSwitcher } from '../../../partials';

interface HeaderWrapperProps {
  onMobileMenuToggle?: () => void;
}

export function HeaderWrapper({ onMobileMenuToggle }: HeaderWrapperProps) {
  const { config: layoutConfig } = useLayout();
  const { config } = useLayoutConfig();
  const { currentUser, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Get collapsed state from layout config (only for desktop)
  const isCollapsed = isMobile ? false : (layoutConfig.app?.sidebar?.default?.minimize?.desktop?.default ?? false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  // Defensive check to ensure config is properly initialized
  if (!config || !config.header || !config.header.display) {
    return null;
  }

  return (
    <AppBar
      position="fixed"
      sx={{
        width: {
          xs: '100%', // Full width on mobile (no sidebar overlap)
          md: config.sidebar.display ? `calc(100% - ${isCollapsed ? config.sidebar.collapsedWidth : config.sidebar.width}px)` : '100%',
        },
        ml: {
          xs: 0, // No margin on mobile
          md: config.sidebar.display ? `${isCollapsed ? config.sidebar.collapsedWidth : config.sidebar.width}px` : 0,
        },
        background: 'linear-gradient(90deg, #6CACE6 0%, #2B5CAB 100%)', 
        zIndex: theme.zIndex.drawer + 1,
        borderRadius: {
          xs: 0, // No border radius on mobile
          md: '12px',
        },
        mt: {
          xs: 0, // No margin top on mobile
          md: 0,
        },
        mb: {
          xs: 0, // No margin bottom on mobile
          md: 0,
        },
        backgroundColor: config.header.backgroundColor,
        color: config.header.textColor,
        boxShadow: config.header.shadow,
        height: config.header.height,
        transition: config.animation.enableTransitions
          ? theme.transitions.create(['width', 'margin-left'], {
              easing: theme.transitions.easing.sharp,
              duration: config.animation.duration,
            })
          : 'none',
      }}
    >
      <Toolbar>
        {/* Mobile menu button */}
        {isMobile && (
          <IconButton color="inherit" aria-label="open drawer" sx={{ color: 'white' }} edge="start" onClick={onMobileMenuToggle}>
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo for mobile */}
        {isMobile && (
          <Link to="/Home" style={{ textDecoration: 'none', marginRight: 16,marginTop:8 }}>
            <img alt="Logo" src={toAbsoluteUrl('media/logos/vol_log.svg')} style={{ height: '32px' , borderRadius: '8px' }} />
          </Link>
        )}

        {/* Title */}
        <Typography variant="h6" component="div" color="white" sx={{ flexGrow: 1, fontWeight: 600, textAlign: 'center' }}>
         هیات والیبال استان زنجان
        </Typography>

        {/* Right side actions */}
        <Box sx={{ backgroundColor:'red',display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Theme Mode Switcher */}
          <ThemeModeSwitcher />

          {/* Notifications */}
          {/* <IconButton size="large" aria-label="show notifications" color="inherit" sx={{ color: theme.palette.text.secondary }}>
            <NotificationsIcon />
          </IconButton> */}

          {/* User menu */}
          {/* <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenu}
            color="inherit"
            sx={{ color: theme.palette.text.secondary }}
          > */}
             {/* <Avatar src={currentUser.image} sx={{ width: 32, height: 32 }} /> : */}
             
              {/* <AccountCircleIcon /> */}
          {/* </IconButton> */}
          {/* <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            sx={{
              '& .MuiPaper-root': {
                minWidth: 200,
                mt: 1,
              },
            }}
          >
            <MenuItem onClick={handleClose}>
              <PersonIcon sx={{ mr: 2 }} />
              Profile
            </MenuItem>
            <MenuItem onClick={handleClose}>
              <SettingsIcon sx={{ mr: 2 }} />
              Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 2 }} />
              Logout
            </MenuItem>
          </Menu> */}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
