import { useState, useEffect, useCallback } from 'react';
import { useLayout, ILayout, setLayoutIntoLocalStorage } from './index';
import { useThemeMode } from '../../partials/layout/theme-mode/ThemeModeProvider';
import { COLORS } from '../../partials/layout/theme-mode/styled/constants';

// Create a simplified config interface that maps to the centralized layout system
export interface SimplifiedLayoutConfig {
  sidebar: {
    width: number;
    collapsedWidth: number;
    backgroundColor: string;
    textColor: string;
    activeItemColor: string;
    activeItemBackgroundColor: string;
    hoverItemBackgroundColor: string;
    borderColor: string;
    display: boolean;
    collapsible: boolean;
    showTooltips: boolean;
  };
  header: {
    height: number;
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    shadow: string;
    display: boolean;
    sticky: boolean;
    showNotifications: boolean;
    showUserMenu: boolean;
  };
  footer: {
    height: number;
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    padding: {
      top: number;
      bottom: number;
      left: number;
      right: number;
    };
    links: {
      color: string;
      hoverColor: string;
      fontSize: number;
      spacing: number;
    };
    copyright: {
      fontSize: number;
      color: string;
    };
    display: boolean;
    showLinks: boolean;
    showCopyright: boolean;
  };
  content: {
    backgroundColor: string;
    padding: {
      top: number;
      bottom: number;
      left: number;
      right: number;
    };
    maxWidth: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'fluid';
    fluid: boolean;
  };
  theme: {
    primaryColor: string;
    secondaryColor: string;
    errorColor: string;
    warningColor: string;
    infoColor: string;
    successColor: string;
    mode: 'light' | 'dark' | 'system';
    borderRadius: number;
    spacing: number;
  };
  animation: {
    duration: number;
    easing: string;
    enableTransitions: boolean;
  };
}

// Convert centralized layout config to simplified config
const convertToSimplifiedConfig = (layoutConfig: ILayout | undefined): SimplifiedLayoutConfig => {
  return {
    sidebar: {
      width: 280,
      collapsedWidth: 70,
      backgroundColor: COLORS.COMMON.WHITE,
      textColor: COLORS.COMMON.BLACK,
      activeItemColor: COLORS.PRIMARY.MAIN,
      activeItemBackgroundColor: COLORS.PRIMARY.LIGHT[100],
      hoverItemBackgroundColor: COLORS.GREY[100],
      borderColor: COLORS.GREY[200],
      display: layoutConfig.app?.sidebar?.display ?? true,
      collapsible: layoutConfig.app?.sidebar?.default?.minimize?.desktop?.enabled ?? true,
      showTooltips: true,
    },
    header: {
      height: 64,
      backgroundColor: COLORS.COMMON.WHITE,
      textColor: COLORS.COMMON.BLACK,
      borderColor: COLORS.GREY[200],
      shadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: layoutConfig.app?.header?.display ?? true,
      sticky: layoutConfig.app?.header?.default?.fixed?.desktop ?? true,
      showNotifications: true,
      showUserMenu: true,
    },
    footer: {
      height: 80,
      backgroundColor: COLORS.COMMON.WHITE,
      textColor: COLORS.GREY[600],
      borderColor: COLORS.GREY[200],
      padding: {
        top: 16,
        bottom: 16,
        left: 24,
        right: 24,
      },
      links: {
        color: COLORS.GREY[600],
        hoverColor: COLORS.PRIMARY.MAIN,
        fontSize: 14,
        spacing: 24,
      },
      copyright: {
        fontSize: 12,
        color: COLORS.GREY[500],
      },
      display: layoutConfig.app?.footer?.display ?? true,
      showLinks: true,
      showCopyright: true,
    },
    content: {
      backgroundColor: COLORS.GREY[100],
      padding: {
        top: 2,
        bottom: 2,
        left: 0,
        right: 0,
      },
      maxWidth: layoutConfig.app?.content?.container === 'fluid' ? 'fluid' : 'lg',
      fluid: layoutConfig.app?.content?.container === 'fluid',
    },
    theme: {
      primaryColor: COLORS.PRIMARY.MAIN,
      secondaryColor: COLORS.SECONDARY.MAIN,
      errorColor: COLORS.ERROR.MAIN,
      warningColor: COLORS.SECONDARY.MAIN,
      infoColor: COLORS.PRIMARY.MAIN,
      successColor: COLORS.SUCCESS.MAIN,
      mode: layoutConfig.app?.general?.mode ?? 'light',
      borderRadius: 8,
      spacing: 8,
    },
    animation: {
      duration: 300,
      easing: 'ease-in-out',
      enableTransitions: true,
    },
  };
};

export const useLayoutConfig = () => {
  const { config: layoutConfig, setLayout } = useLayout();
  const { mode, updateMode } = useThemeMode();
  
  // Initialize with default config to prevent undefined errors
  const defaultConfig = convertToSimplifiedConfig(layoutConfig);
  const [config, setConfig] = useState<SimplifiedLayoutConfig>(defaultConfig);

  // Update local state when layout config changes
  useEffect(() => {
    if (layoutConfig) {
      setConfig(convertToSimplifiedConfig(layoutConfig));
    }
  }, [layoutConfig]);

  // Sync theme mode with layout config
  useEffect(() => {
    if (config.theme.mode !== mode) {
      updateMode(config.theme.mode);
    }
  }, [config.theme.mode, mode, updateMode]);

  // Update layout config
  const updateConfig = useCallback((updates: Partial<SimplifiedLayoutConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    
    // Convert back to centralized layout format and update
    const layoutUpdates: Partial<ILayout> = {};
    
    if (updates.sidebar) {
      layoutUpdates.app = {
        ...layoutConfig.app,
        sidebar: {
          ...layoutConfig.app?.sidebar,
          display: updates.sidebar.display,
        },
      };
    }
    
    if (updates.header) {
      layoutUpdates.app = {
        ...layoutUpdates.app,
        ...layoutConfig.app,
        header: {
          ...layoutConfig.app?.header,
          display: updates.header.display,
        },
      };
    }
    
    if (updates.footer) {
      layoutUpdates.app = {
        ...layoutUpdates.app,
        ...layoutConfig.app,
        footer: {
          ...layoutConfig.app?.footer,
          display: updates.footer.display,
        },
      };
    }
    
    if (updates.content) {
      layoutUpdates.app = {
        ...layoutUpdates.app,
        ...layoutConfig.app,
        content: {
          ...layoutConfig.app?.content,
          container: updates.content.fluid ? 'fluid' : 'fixed',
        },
      };
    }
    
    if (updates.theme) {
      layoutUpdates.app = {
        ...layoutUpdates.app,
        ...layoutConfig.app,
        general: {
          ...layoutConfig.app?.general,
          mode: updates.theme.mode,
          primaryColor: updates.theme.primaryColor,
        },
      };
    }
    
    setLayout(layoutUpdates);
  }, [config, layoutConfig, setLayout]);

  // Sidebar methods
  const setSidebarWidth = useCallback((width: number) => {
    updateConfig({
      sidebar: { ...config.sidebar, width },
    });
  }, [config.sidebar, updateConfig]);

  const setSidebarCollapsedWidth = useCallback((width: number) => {
    updateConfig({
      sidebar: { ...config.sidebar, collapsedWidth: width },
    });
  }, [config.sidebar, updateConfig]);

  const setSidebarColors = useCallback((backgroundColor: string, textColor: string) => {
    updateConfig({
      sidebar: { ...config.sidebar, backgroundColor, textColor },
    });
  }, [config.sidebar, updateConfig]);

  const toggleSidebar = useCallback(() => {
    updateConfig({
      sidebar: { ...config.sidebar, display: !config.sidebar.display },
    });
  }, [config.sidebar, updateConfig]);

  // Header methods
  const setHeaderHeight = useCallback((height: number) => {
    updateConfig({
      header: { ...config.header, height },
    });
  }, [config.header, updateConfig]);

  const setHeaderColors = useCallback((backgroundColor: string, textColor: string) => {
    updateConfig({
      header: { ...config.header, backgroundColor, textColor },
    });
  }, [config.header, updateConfig]);

  const toggleHeader = useCallback(() => {
    updateConfig({
      header: { ...config.header, display: !config.header.display },
    });
  }, [config.header, updateConfig]);

  const setHeaderVisibility = useCallback((visibility: boolean) => {
    updateConfig({
      header: { ...config.header, display: visibility },
    });
  }, [config.header, updateConfig]);

  // Footer methods
  const setFooterHeight = useCallback((height: number) => {
    updateConfig({
      footer: { ...config.footer, height },
    });
  }, [config.footer, updateConfig]);

  const setFooterColors = useCallback((backgroundColor: string, textColor: string) => {
    updateConfig({
      footer: { ...config.footer, backgroundColor, textColor },
    });
  }, [config.footer, updateConfig]);

  const toggleFooter = useCallback(() => {
    updateConfig({
      footer: { ...config.footer, display: !config.footer.display },
    });
  }, [config.footer, updateConfig]);

  // Theme methods
  const setThemeMode = useCallback(
    (mode: 'light' | 'dark' | 'system') => {
      updateMode(mode);
      updateConfig({
        theme: { ...config.theme, mode },
      });
    },
    [config.theme, updateConfig, updateMode],
  );

  const setPrimaryColor = useCallback((color: string) => {
    updateConfig({
      theme: { ...config.theme, primaryColor: color },
    });
  }, [config.theme, updateConfig]);

  // Content methods
  const setContentMaxWidth = useCallback((maxWidth: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'fluid') => {
    updateConfig({
      content: { ...config.content, maxWidth, fluid: maxWidth === 'fluid' },
    });
  }, [config.content, updateConfig]);

  const setContentFluid = useCallback((fluid: boolean) => {
    updateConfig({
      content: { ...config.content, fluid },
    });
  }, [config.content, updateConfig]);

  // Animation methods
  const setAnimationDuration = useCallback((duration: number) => {
    updateConfig({
      animation: { ...config.animation, duration },
    });
  }, [config.animation, updateConfig]);

  const toggleTransitions = useCallback(() => {
    updateConfig({
      animation: { ...config.animation, enableTransitions: !config.animation.enableTransitions },
    });
  }, [config.animation, updateConfig]);

  return {
    config,
    updateConfig,
    setPreset: () => {}, // Placeholder for preset functionality

    // Sidebar
    setSidebarWidth,
    setSidebarCollapsedWidth,
    setSidebarColors,
    toggleSidebar,

    // Header
    setHeaderHeight,
    setHeaderColors,
    toggleHeader,
    setHeaderVisibility,

    // Footer
    setFooterHeight,
    setFooterColors,
    toggleFooter,

    // Theme
    setThemeMode,
    setPrimaryColor,

    // Content
    setContentMaxWidth,
    setContentFluid,

    // Animation
    setAnimationDuration,
    toggleTransitions,
  };
};