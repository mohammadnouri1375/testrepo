import { ILayout } from "./_Models";
import { COLORS } from "../../partials/layout/theme-mode/styled/constants";

export const DefaultConfig: ILayout = {
  layoutType: "light-sidebar",
  main: {
    componentName: "main",
    type: "default",
    pageBgWhite: false,
    iconType: "duotone",
  },
  app: {
    general: {
      componentName: "general",
      evolution: true,
      layoutType: "default",
      mode: "light",
      rtl: true,
      primaryColor: COLORS.PRIMARY.MAIN,
      pageBgWhite: false,
      pageWidth: "default",
      // Material-UI theme configuration
      muiTheme: {
        palette: {
          mode: "light",
          primary: {
            main: COLORS.PRIMARY.MAIN,
            light: COLORS.PRIMARY.LIGHT[300],
            dark: COLORS.PRIMARY.DARK[100],
          },
          secondary: {
            main: COLORS.SECONDARY.MAIN,
            light: COLORS.SECONDARY.LIGHT[300],
            dark: COLORS.SECONDARY.DARK[100],
          },
          background: {
            default: COLORS.GREY[100],
            paper: COLORS.COMMON.WHITE,
          },
          text: {
            primary: COLORS.COMMON.BLACK,
            secondary: COLORS.GREY[600],
          },
        },
        typography: {
          fontFamily: 'IRANSansX',
          fontSize: 14,
          h1: {
            fontSize: "2.5rem",
            fontWeight: 600,
          },
          h2: {
            fontSize: "2rem",
            fontWeight: 600,
          },
          h3: {
            fontSize: "1.75rem",
            fontWeight: 600,
          },
          h4: {
            fontSize: "1.5rem",
            fontWeight: 600,
          },
          h5: {
            fontSize: "1.25rem",
            fontWeight: 600,
          },
          h6: {
            fontSize: "1rem",
            fontWeight: 600,
          },
        },
        spacing: 8,
        shape: {
          borderRadius: 8,
        },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: COLORS.COMMON.WHITE,
                color: COLORS.COMMON.BLACK,
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              },
            },
          },
          MuiDrawer: {
            styleOverrides: {
              paper: {
                backgroundColor: COLORS.COMMON.WHITE,
                borderRight: `1px solid ${COLORS.GREY[200]}`,
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 8,
                textTransform: "none",
                fontWeight: 500,
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: 12,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              },
            },
          },
          MuiContainer: {
            styleOverrides: {
              root: {
                paddingLeft: "16px",
                paddingRight: "16px",
                "@media (min-width: 600px)": {
                  paddingLeft: "24px",
                  paddingRight: "24px",
                },
              },
            },
          },
        },
      },
    },
    header: {
      componentName: "header",
      display: true,
      default: {
        container: "fluid",
        containerClass: "",
        fixed: {
          desktop: true,
          mobile: true,
        },
        content: "menu",
        menu: {
          display: true,
          iconType: "svg",
        },
        stacked: false,
        sticky: {
          enabled: true,
          attributes: {
            "data-kt-sticky": "true",
            "data-kt-sticky-name": "header",
            "data-kt-sticky-offset": "300px",
          },
        },
        minimize: {
          enabled: true,
          attributes: {
            "data-kt-header-minimize": "on",
            "data-kt-header-minimize-mobile": "on",
          },
        },
      },
    },
    sidebar: {
      componentName: "sidebar",
      display: true,
      default: {
        class: "",
        push: {
          header: true,
          toolbar: true,
          footer: true,
        },
        drawer: {
          enabled: true,
          attributes: {
            "data-kt-drawer": "true",
            "data-kt-drawer-name": "app-sidebar",
            "data-kt-drawer-activate": "{default: true, lg: false}",
            "data-kt-drawer-overlay": "true",
            "data-kt-drawer-width": "280px",
            "data-kt-drawer-direction": "start",
            "data-kt-drawer-toggle": "#kt_app_sidebar_mobile_toggle",
          },
        },
        sticky: {
          enabled: true,
          attributes: {
            "data-kt-sticky": "true",
            "data-kt-sticky-name": "sidebar",
            "data-kt-sticky-offset": "20px",
          },
        },
        fixed: {
          desktop: true,
        },
        minimize: {
          desktop: {
            enabled: true,
            default: false,
            hoverable: true,
          },
          mobile: {
            enabled: false, // Disable minimize on mobile
            default: false,
            hoverable: false,
          },
        },
        collapse: {
          desktop: {
            enabled: true,
            default: false,
          },
          mobile: {
            enabled: false, // Disable collapse on mobile
            default: false,
          },
        },
        menu: {
          iconType: "svg",
        },
        stacked: false,
      },
      toggle: true,
    },
    toolbar: {
      componentName: "toolbar",
      display: true,
      layout: "classic",
      class: "",
      container: "fluid",
      containerClass: "",
      fixed: {
        desktop: false,
        mobile: false,
      },
      swap: {
        enabled: false,
        attributes: {
          "data-kt-swap": "true",
          "data-kt-swap-name": "toolbar",
        },
      },
      sticky: {
        enabled: false,
        attributes: {
          "data-kt-sticky": "true",
          "data-kt-sticky-name": "toolbar",
          "data-kt-sticky-offset": "200px",
        },
      },
      minimize: {
        enabled: false,
        attributes: {
          "data-kt-minimize": "true",
          "data-kt-minimize-name": "toolbar",
        },
      },
      // Material-UI specific settings
      filterButton: false,
      daterangepickerButton: false,
      primaryButton: false,
      primaryButtonLabel: "Create",
      primaryButtonModal: "create-app",
      secondaryButton: false,
    },
    pageTitle: {
      componentName: "page-title",
      display: true,
      breadCrumb: true,
      description: false,
      direction: "column",
      class: "",
    },
    content: {
      componentName: "content",
      container: "fluid",
      class: "",
    },
    footer: {
      componentName: "footer",
      display: true,
      container: "fluid",
      containerClass: "",
      placement: "bottom",
      fixed: {
        desktop: false,
        mobile: false,
      },
    },
    sidebarPanel: {
      componentName: "sidebar-panel",
      display: false,
    },
    pageLoader: {
      componentName: "page-loader",
      type: "none",
      logoImage: "default.svg",
      logoClass: "",
    },
  },
  illustrations: {
    componentName: "illustrations",
    set: "sketchy-1",
  },
  scrolltop: {
    componentName: "scrolltop",
    display: true,
  },
  engage: {
    componentName: "engage",
    demos: {
      enabled: true,
    },
    purchase: {
      enabled: false,
    },
  },
};