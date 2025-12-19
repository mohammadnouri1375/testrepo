import { useState } from 'react'
import { 
  Box, 
  Card, 
  CardContent, 
  CardHeader, 
  Typography, 
  Tabs, 
  Tab, 
  FormControlLabel, 
  Switch, 
  RadioGroup, 
  Radio, 
  Button, 
  CircularProgress, 
  Grid, 
  Paper,
  Divider,
  Chip,
  useTheme,
  useMediaQuery
} from '@mui/material'
import { 
  Build as BuildIcon, 
  Preview as PreviewIcon, 
  Refresh as RefreshIcon 
} from '@mui/icons-material'
import { KTIcon, toAbsoluteUrl } from '../../../_metronic/helpers'
import { useLayout, ILayout, setLayoutIntoLocalStorage } from '../../../_metronic/layout/core'
import { ToolbarWrapper } from '../../../_metronic/layout/components/toolbar'
import { Content } from '../../../_metronic/layout/components/content'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`layout-tabpanel-${index}`}
      aria-labelledby={`layout-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  )
}

const BuilderPage: React.FC = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const { config: layoutConfig, setLayout } = useLayout()
  const [tab, setTab] = useState(0)
  const [config, setConfig] = useState<ILayout>(layoutConfig)
  const [configLoading, setConfigLoading] = useState<boolean>(false)
  const [resetLoading, setResetLoading] = useState<boolean>(false)

  const updateConfig = () => {
    setConfigLoading(true)
    try {
      setLayout(config)
      setLayoutIntoLocalStorage(config)
      window.location.reload()
    } catch (error) {
      setConfig(layoutConfig)
      setConfigLoading(false)
    }
  }

  const reset = () => {
    setResetLoading(true)
    setTimeout(() => {
      setConfig(layoutConfig)
      setResetLoading(false)
    }, 1000)
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue)
  }

  return (
    <>
      <ToolbarWrapper />
      <Content>
        {/* Header Card */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', py: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 80,
                  height: 80,
                  borderRadius: 2,
                  backgroundColor: 'primary.50',
                  position: 'relative',
                  mr: 3,
                }}
              >
                <BuildIcon 
                  sx={{ 
                    fontSize: 40, 
                    color: 'primary.main',
                    position: 'absolute',
                    zIndex: 1
                  }} 
                />
                <Box
                  sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: 2,
                    backgroundColor: 'primary.main',
                    opacity: 0.1,
                  }}
                />
              </Box>

              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Layout Builder
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  The layout builder assists you in setting and configuring your preferred project layout
                  specifications and previewing it in real-time.
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  You can also configure the Layout in the code (
                  <Chip 
                    label="src/_metronic/layout/core/_LayoutConfig.ts" 
                    size="small" 
                    variant="outlined"
                    sx={{ mx: 0.5 }}
                  />
                  file). Don't forget to clear your local storage when changing _LayoutConfig.
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Main Configuration Card */}
        <Card>
          <CardHeader>
            <Tabs
              value={tab}
              onChange={handleTabChange}
              aria-label="layout configuration tabs"
              variant={isMobile ? "scrollable" : "standard"}
              scrollButtons="auto"
            >
              <Tab label="Sidebar" />
              <Tab label="Header" />
              <Tab label="Toolbar" />
            </Tabs>
          </CardHeader>

          <CardContent>
            <TabPanel value={tab} index={0}>
              {/* Sidebar Configuration */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Fixed
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fixed sidebar mode
                    </Typography>
                  </Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={config.app?.sidebar?.default?.fixed?.desktop || false}
                        onChange={() => {
                          const con = {...config}
                          if (con.app?.sidebar?.default?.fixed) {
                            con.app.sidebar.default.fixed.desktop = !con.app.sidebar.default.fixed.desktop
                            setConfig({...con})
                          }
                        }}
                      />
                    }
                    label=""
                  />
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Minimize
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Sidebar minimize mode
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={config.app?.sidebar?.default?.minimize?.desktop?.enabled || false}
                          onChange={() => {
                            const con = {...config}
                            if (con.app?.sidebar?.default?.minimize?.desktop) {
                              con.app.sidebar.default.minimize.desktop.enabled = 
                                !con.app.sidebar.default.minimize.desktop.enabled
                              setConfig({...con})
                            }
                          }}
                        />
                      }
                      label="Minimize Toggle"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={config.app?.sidebar?.default?.minimize?.desktop?.hoverable || false}
                          onChange={() => {
                            const con = {...config}
                            if (con.app?.sidebar?.default?.minimize?.desktop) {
                              con.app.sidebar.default.minimize.desktop.hoverable = 
                                !con.app.sidebar.default.minimize.desktop.hoverable
                              setConfig({...con})
                            }
                          }}
                        />
                      }
                      label="Hoverable"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={config.app?.sidebar?.default?.minimize?.desktop?.default || false}
                          onChange={() => {
                            const con = {...config}
                            if (con.app?.sidebar?.default?.minimize?.desktop) {
                              con.app.sidebar.default.minimize.desktop.default = 
                                !con.app.sidebar.default.minimize.desktop.default
                              setConfig({...con})
                            }
                          }}
                        />
                      }
                      label="Default Minimized"
                    />
                  </Box>
                </Box>
              </Box>
            </TabPanel>

            <TabPanel value={tab} index={1}>
              {/* Header Configuration */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Fixed
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fixed header mode
                    </Typography>
                  </Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={config.app?.header?.default?.fixed?.desktop || false}
                        onChange={() => {
                          const con = {...config}
                          if (con.app?.header?.default?.fixed) {
                            con.app.header.default.fixed.desktop = !con.app.header.default.fixed.desktop
                            setConfig({...con})
                          }
                        }}
                      />
                    }
                    label=""
                  />
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Content
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Header content type
                  </Typography>
                  <RadioGroup
                    value={config.app?.header?.default?.content || 'menu'}
                    onChange={(e) => {
                      const con = {...config}
                      if (con.app?.header?.default) {
                        con.app.header.default.content = e.target.value as 'menu' | 'page-title'
                        setConfig({...con})
                      }
                    }}
                    row
                  >
                    <FormControlLabel value="menu" control={<Radio />} label="Menu" />
                    <FormControlLabel value="page-title" control={<Radio />} label="Page Title" />
                  </RadioGroup>
                </Box>
              </Box>
            </TabPanel>

            <TabPanel value={tab} index={2}>
              {/* Toolbar Configuration */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Fixed
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Fixed toolbar mode
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={config.app?.toolbar?.fixed?.desktop || false}
                          onChange={() => {
                            const con = {...config}
                            if (con.app?.toolbar?.fixed) {
                              con.app.toolbar.fixed.desktop = !con.app.toolbar.fixed.desktop
                              setConfig({...con})
                            }
                          }}
                        />
                      }
                      label="Desktop Mode"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={config.app?.toolbar?.fixed?.mobile || false}
                          onChange={() => {
                            const con = {...config}
                            if (con.app?.toolbar?.fixed) {
                              con.app.toolbar.fixed.mobile = !con.app.toolbar.fixed.mobile
                              setConfig({...con})
                            }
                          }}
                        />
                      }
                      label="Mobile Mode"
                    />
                  </Box>
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Layout
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Select a toolbar layout
                  </Typography>
                  
                  <Grid container spacing={2}>
                    {[
                      { value: 'classic', label: 'Classic', image: '/media/misc/layout/toolbar-classic.png' },
                      { value: 'saas', label: 'SaaS', image: '/media/misc/layout/toolbar-saas.png' },
                      { value: 'accounting', label: 'Accounting', image: '/media/misc/layout/toolbar-accounting.png' },
                      { value: 'extended', label: 'Extended', image: '/media/misc/layout/toolbar-extended.png' },
                      { value: 'reports', label: 'Reports', image: '/media/misc/layout/toolbar-reports.png' },
                    ].map((layout) => (
                      <Grid item xs={12} sm={6} md={4} key={layout.value}>
                        <Paper
                          sx={{
                            p: 2,
                            cursor: 'pointer',
                            border: 2,
                            borderColor: config.app?.toolbar?.layout === layout.value ? 'primary.main' : 'divider',
                            backgroundColor: config.app?.toolbar?.layout === layout.value ? 'primary.50' : 'background.paper',
                            '&:hover': {
                              borderColor: 'primary.main',
                              backgroundColor: 'primary.50',
                            },
                          }}
                          onClick={() => {
                            const con = {...config}
                            if (con.app?.toolbar) {
                              con.app.toolbar.layout = layout.value as any
                              setConfig({...con})
                            }
                          }}
                        >
                          <Box sx={{ textAlign: 'center' }}>
                            <img
                              src={toAbsoluteUrl(layout.image)}
                              alt={layout.label}
                              style={{ width: '100%', maxWidth: 200, height: 'auto' }}
                            />
                            <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
                              {layout.label}
                            </Typography>
                          </Box>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Box>
            </TabPanel>
          </CardContent>
          
          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="contained"
                onClick={updateConfig}
                disabled={configLoading}
                startIcon={configLoading ? <CircularProgress size={20} /> : <PreviewIcon />}
                sx={{
                  minWidth: 120,
                }}
              >
                {configLoading ? 'Please wait...' : 'Preview'}
              </Button>

              <Button
                variant="outlined"
                onClick={reset}
                disabled={resetLoading}
                startIcon={resetLoading ? <CircularProgress size={20} /> : <RefreshIcon />}
                sx={{
                  minWidth: 120,
                }}
              >
                {resetLoading ? 'Please wait...' : 'Reset'}
              </Button>
            </Box>
          </Box>
        </Card>
      </Content>
    </>
  )
}

export {BuilderPage}
