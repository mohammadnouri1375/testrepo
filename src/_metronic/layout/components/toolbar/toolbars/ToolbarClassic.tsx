
import { useState } from 'react'
import { Box, Button, IconButton, Menu, MenuItem, Typography, Chip, useTheme } from '@mui/material'
import { 
  FilterList as FilterIcon, 
  CalendarToday as CalendarIcon,
  Add as AddIcon,
  MoreVert as MoreIcon
} from '@mui/icons-material'
import { KTIcon } from '../../../../helpers'
import { CreateAppModal, Dropdown1 } from '../../../../partials'
import { useLayout } from '../../../core'

const ToolbarClassic = () => {
  const { config } = useLayout()
  const theme = useTheme()
  const [showCreateAppModal, setShowCreateAppModal] = useState<boolean>(false)
  const [filterAnchor, setFilterAnchor] = useState<null | HTMLElement>(null)
  const [dateRangeAnchor, setDateRangeAnchor] = useState<null | HTMLElement>(null)

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setFilterAnchor(event.currentTarget)
  }

  const handleFilterClose = () => {
    setFilterAnchor(null)
  }

  const handleDateRangeClick = (event: React.MouseEvent<HTMLElement>) => {
    setDateRangeAnchor(event.currentTarget)
  }

  const handleDateRangeClose = () => {
    setDateRangeAnchor(null)
  }

  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: 2,
      flexWrap: 'wrap'
    }}>
      {/* Filter Button */}
      {config.app?.toolbar?.filterButton && (
        <Box>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterIcon />}
            onClick={handleFilterClick}
            sx={{
              fontWeight: 600,
              textTransform: 'none',
              borderColor: 'divider',
              color: 'text.secondary',
              '&:hover': {
                borderColor: 'primary.main',
                color: 'primary.main',
                backgroundColor: 'primary.50',
              },
            }}
          >
            Filter
          </Button>
          <Menu
            anchorEl={filterAnchor}
            open={Boolean(filterAnchor)}
            onClose={handleFilterClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
          >
            <MenuItem onClick={handleFilterClose}>
              <Typography variant="body2">Filter Option 1</Typography>
            </MenuItem>
            <MenuItem onClick={handleFilterClose}>
              <Typography variant="body2">Filter Option 2</Typography>
            </MenuItem>
          </Menu>
        </Box>
      )}

      {/* Date Range Picker Button */}
      {config.app?.toolbar?.daterangepickerButton && (
        <Box>
          <Button
            variant="outlined"
            size="small"
            startIcon={<CalendarIcon />}
            onClick={handleDateRangeClick}
            sx={{
              fontWeight: 600,
              textTransform: 'none',
              borderColor: 'divider',
              color: 'text.secondary',
              px: 3,
              '&:hover': {
                borderColor: 'primary.main',
                color: 'primary.main',
                backgroundColor: 'primary.50',
              },
            }}
          >
            <Typography variant="body2" sx={{ mr: 1 }}>
              Loading date range...
            </Typography>
          </Button>
          <Menu
            anchorEl={dateRangeAnchor}
            open={Boolean(dateRangeAnchor)}
            onClose={handleDateRangeClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
          >
            <MenuItem onClick={handleDateRangeClose}>
              <Typography variant="body2">Today</Typography>
            </MenuItem>
            <MenuItem onClick={handleDateRangeClose}>
              <Typography variant="body2">This Week</Typography>
            </MenuItem>
            <MenuItem onClick={handleDateRangeClose}>
              <Typography variant="body2">This Month</Typography>
            </MenuItem>
          </Menu>
        </Box>
      )}

      {/* Secondary Button */}
      {config.app?.toolbar?.secondaryButton && (
        <Button
          variant="outlined"
          size="small"
          sx={{
            fontWeight: 600,
            textTransform: 'none',
            borderColor: 'divider',
            color: 'text.secondary',
            '&:hover': {
              borderColor: 'primary.main',
              color: 'primary.main',
              backgroundColor: 'primary.50',
            },
          }}
        >
          Filter
        </Button>
      )}

      {/* Primary Button */}
      {config.app?.toolbar?.primaryButton && (
        <Button
          variant="contained"
          size="small"
          startIcon={<AddIcon />}
          onClick={() => setShowCreateAppModal(true)}
          sx={{
            fontWeight: 600,
            textTransform: 'none',
            backgroundColor: 'primary.main',
            '&:hover': {
              backgroundColor: 'primary.dark',
            },
          }}
        >
          {config.app?.toolbar?.primaryButtonLabel || 'Create'}
        </Button>
      )}

      <CreateAppModal 
        show={showCreateAppModal} 
        handleClose={() => setShowCreateAppModal(false)} 
      />
    </Box>
  )
}

export { ToolbarClassic }
