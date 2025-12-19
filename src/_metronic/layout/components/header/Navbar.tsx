import React, { useState } from 'react';
import { 
  Box, 
  IconButton, 
  Avatar, 
  Menu, 
  MenuItem, 
  Divider, 
  Typography,
  Badge,
  Tooltip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
  Add as AddIcon,
  Chat as ChatIcon,
} from '@mui/icons-material';
import { KTIcon, toAbsoluteUrl } from '../../../helpers';
import { useLayout } from '../../core';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../../app/modules/auth';

const itemClass = 'ms-1 ms-md-4';
const btnClass = 'btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-35px h-35px';
const userAvatarClass = 'symbol-35px';
const btnIconClass = 'fs-2';

const Navbar = () => {
  const navigate = useNavigate();
  const { config } = useLayout();
  const { currentUser, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchor, setNotificationAnchor] = useState<null | HTMLElement>(null);

  const handleUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationMenu = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: 1,
      flexShrink: 0,
      px: 1
    }}>
      {/* Search Button */}
      <Tooltip title="Search">
        <IconButton 
          size="small" 
          sx={{ 
            color: 'text.secondary',
            '&:hover': { 
              backgroundColor: 'action.hover',
              color: 'primary.main' 
            }
          }}
        >
          <SearchIcon />
        </IconButton>
      </Tooltip>

      {/* Activities Button */}
      <Tooltip title="Activities">
        <IconButton 
          size="small" 
          sx={{ 
            color: 'text.secondary',
            '&:hover': { 
              backgroundColor: 'action.hover',
              color: 'primary.main' 
            }
          }}
        >
          <KTIcon iconName='chart-simple' className="fs-2" />
        </IconButton>
      </Tooltip>

      {/* Add Button */}
      <Tooltip title="Add New">
        <IconButton 
          size="small" 
          sx={{ 
            color: 'text.secondary',
            '&:hover': { 
              backgroundColor: 'action.hover',
              color: 'primary.main' 
            }
          }}
        >
          <AddIcon />
        </IconButton>
      </Tooltip>

      {/* Chat Button */}
      <Tooltip title="Messages">
        <IconButton 
          size="small" 
          sx={{ 
            color: 'text.secondary',
            position: 'relative',
            '&:hover': { 
              backgroundColor: 'action.hover',
              color: 'primary.main' 
            }
          }}
        >
          <ChatIcon />
          <Box
            sx={{
              position: 'absolute',
              top: 4,
              right: 4,
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: 'success.main',
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { opacity: 1 },
                '50%': { opacity: 0.5 },
                '100%': { opacity: 1 },
              },
            }}
          />
        </IconButton>
      </Tooltip>

      {/* Notifications */}
      <Tooltip title="Notifications">
        <IconButton 
          size="small" 
          onClick={handleNotificationMenu}
          sx={{ 
            color: 'text.secondary',
            '&:hover': { 
              backgroundColor: 'action.hover',
              color: 'primary.main' 
            }
          }}
        >
          <Badge badgeContent={3} color="error" variant="dot">
            <NotificationsIcon />
          </Badge>
        </IconButton>
      </Tooltip>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleNotificationClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiPaper-root': {
            minWidth: 300,
            mt: 1,
          },
        }}
      >
        <MenuItem onClick={handleNotificationClose}>
          <Typography variant="body2" color="text.secondary">
            No new notifications
          </Typography>
        </MenuItem>
      </Menu>

      {/* User Avatar */}
      <Tooltip title="User Menu">
        <IconButton
          onClick={handleUserMenu}
          sx={{ 
            p: 0.5,
            '&:hover': { 
              backgroundColor: 'action.hover'
            }
          }}
        >
          <Avatar 
            src={toAbsoluteUrl('media/avatars/user.png')} 
            sx={{ 
              width: 35, 
              height: 35,
              border: '2px solid',
              borderColor: 'divider'
            }} 
          />
        </IconButton>
      </Tooltip>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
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
      </Menu>

      {/* Mobile Header Menu Toggle */}
      {config.app?.header?.default?.menu?.display && isMobile && (
        <Tooltip title="Show header menu">
          <IconButton 
            size="small"
            sx={{ 
              color: 'text.secondary',
              '&:hover': { 
                backgroundColor: 'action.hover',
                color: 'primary.main' 
              }
            }}
          >
            <KTIcon iconName="text-align-left" className="fs-2" />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};

export { Navbar };
