import {
  alpha,
  createTheme,
  type PaletteMode,
  type ThemeOptions,
} from '@mui/material/styles';

const lightPalette = {
  primary: {
    main: '#2563eb',
    light: '#60a5fa',
    dark: '#1d4ed8',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#7c3aed',
    light: '#a78bfa',
    dark: '#6d28d9',
    contrastText: '#ffffff',
  },
  success: {
    main: '#059669',
    light: '#34d399',
    dark: '#047857',
  },
  warning: {
    main: '#d97706',
    light: '#fbbf24',
    dark: '#b45309',
  },
  error: {
    main: '#dc2626',
    light: '#f87171',
    dark: '#b91c1c',
  },
  info: {
    main: '#0284c7',
    light: '#38bdf8',
    dark: '#0369a1',
  },
  background: {
    default: '#f4f6fb',
    paper: '#ffffff',
  },
  text: {
    primary: '#0f172a',
    secondary: '#64748b',
    disabled: '#94a3b8',
  },
  divider: 'rgba(15, 23, 42, 0.09)',
};

const darkPalette = {
  primary: {
    main: '#60a5fa',
    light: '#93c5fd',
    dark: '#3b82f6',
    contrastText: '#0b1220',
  },
  secondary: {
    main: '#a78bfa',
    light: '#c4b5fd',
    dark: '#8b5cf6',
    contrastText: '#0b1220',
  },
  success: {
    main: '#34d399',
    light: '#6ee7b7',
    dark: '#10b981',
  },
  warning: {
    main: '#fbbf24',
    light: '#fcd34d',
    dark: '#f59e0b',
  },
  error: {
    main: '#f87171',
    light: '#fca5a5',
    dark: '#ef4444',
  },
  info: {
    main: '#38bdf8',
    light: '#7dd3fc',
    dark: '#0ea5e9',
  },
  background: {
    default: '#0b1220',
    paper: '#111c2f',
  },
  text: {
    primary: '#e2e8f0',
    secondary: '#94a3b8',
    disabled: '#64748b',
  },
  divider: 'rgba(148, 163, 184, 0.16)',
};

type AppThemeOptions = ThemeOptions & {
  sidebar?: {
    width: number;
    closedWidth: number;
  };
};

export const createAppTheme = (mode: PaletteMode) => {
  const isDark = mode === 'dark';
  const palette = isDark ? darkPalette : lightPalette;
  const cardShadow = isDark
    ? '0 1px 2px rgba(0, 0, 0, 0.28)'
    : '0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04)';

  const options: AppThemeOptions = {
    palette: {
      mode,
      ...palette,
    },
    sidebar: {
      width: 236,
      closedWidth: 60,
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        '"PingFang SC"',
        '"Microsoft YaHei"',
        'sans-serif',
      ].join(','),
      fontSize: 14,
      htmlFontSize: 16,
      h1: { fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em' },
      h2: { fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.015em' },
      h3: { fontSize: '1.25rem', fontWeight: 650, lineHeight: 1.35 },
      h4: { fontSize: '1.125rem', fontWeight: 650, lineHeight: 1.4 },
      h5: { fontSize: '1rem', fontWeight: 650, lineHeight: 1.45 },
      h6: { fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.45 },
      subtitle1: { fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.45 },
      subtitle2: { fontSize: '0.8125rem', fontWeight: 600, lineHeight: 1.45 },
      body1: { fontSize: '0.875rem', lineHeight: 1.55 },
      body2: { fontSize: '0.8125rem', lineHeight: 1.5 },
      button: {
        fontSize: '0.8125rem',
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: 0,
      },
      caption: { fontSize: '0.75rem', lineHeight: 1.45 },
      overline: { fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.08em' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: palette.background.default,
            color: palette.text.primary,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          '#root': {
            backgroundColor: palette.background.default,
          },
          '::selection': {
            backgroundColor: alpha(palette.primary.main, 0.18),
          },
          '*::-webkit-scrollbar': {
            width: '8px',
            height: '8px',
          },
          '*::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '*::-webkit-scrollbar-thumb': {
            background: isDark ? 'rgba(148, 163, 184, 0.3)' : 'rgba(100, 116, 139, 0.24)',
            borderRadius: '999px',
            '&:hover': {
              background: isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(100, 116, 139, 0.4)',
            },
          },
          '.no-print': {},
          '@media print': {
            body: { backgroundColor: '#fff' },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderRadius: 12,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            borderRadius: 12,
            border: `1px solid ${palette.divider}`,
            boxShadow: cardShadow,
            backgroundImage: 'none',
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: 20,
            '&:last-child': {
              paddingBottom: 20,
            },
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            minHeight: 34,
            borderRadius: 8,
            paddingInline: 14,
            paddingBlock: 6,
            fontWeight: 600,
            boxShadow: 'none',
          },
          sizeSmall: {
            minHeight: 30,
            paddingInline: 10,
            paddingBlock: 4,
            fontSize: '0.75rem',
          },
          contained: {
            '&:hover': {
              boxShadow: isDark
                ? '0 4px 10px rgba(0, 0, 0, 0.25)'
                : '0 4px 10px rgba(37, 99, 235, 0.16)',
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: 7,
          },
          sizeSmall: {
            padding: 5,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
          margin: 'dense',
          size: 'small',
          fullWidth: true,
        },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 8,
              fontSize: '0.875rem',
              backgroundColor: isDark ? 'rgba(2, 8, 20, 0.28)' : 'rgba(248, 250, 252, 0.75)',
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: palette.primary.main,
              },
            },
            '& .MuiOutlinedInput-input': {
              paddingTop: 9,
              paddingBottom: 9,
            },
          },
        },
      },
      MuiFormControl: {
        defaultProps: {
          variant: 'outlined',
          margin: 'dense',
          size: 'small',
          fullWidth: true,
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontSize: '0.8125rem',
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            fontSize: '0.75rem',
            marginLeft: 2,
            marginTop: 4,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? 'rgba(17, 28, 47, 0.96)' : 'rgba(255, 255, 255, 0.96)',
            color: palette.text.primary,
            borderBottom: `1px solid ${palette.divider}`,
            boxShadow: 'none',
            backdropFilter: 'blur(12px)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: 'none',
            backgroundColor: isDark ? '#0f1a2d' : '#ffffff',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${palette.divider}`,
            padding: '8px 12px',
            fontSize: '0.8125rem',
            lineHeight: 1.45,
          },
          head: {
            fontWeight: 600,
            backgroundColor: isDark ? 'rgba(148, 163, 184, 0.06)' : '#f8fafc',
            color: palette.text.secondary,
            padding: '9px 12px',
            fontSize: '0.75rem',
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            height: 26,
            borderRadius: 6,
            fontWeight: 600,
            fontSize: '0.75rem',
          },
          sizeSmall: {
            height: 22,
            fontSize: '0.6875rem',
          },
          label: {
            paddingLeft: 8,
            paddingRight: 8,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            fontSize: '0.75rem',
            borderRadius: 6,
            padding: '6px 10px',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 12,
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: {
            fontSize: '1rem',
            fontWeight: 650,
            padding: '18px 20px 10px',
          },
        },
      },
      MuiDialogContent: {
        styleOverrides: {
          root: {
            padding: '8px 20px',
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: {
            padding: '12px 20px 16px',
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            border: `1px solid ${palette.divider}`,
            boxShadow: 'none',
            backgroundImage: 'none',
            '&:before': { display: 'none' },
            '&.Mui-expanded': { margin: 0 },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: {
            minHeight: 52,
          },
          content: {
            marginTop: 10,
            marginBottom: 10,
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontSize: '0.8125rem',
            paddingTop: 6,
            paddingBottom: 6,
          },
        },
      },
      MuiList: {
        styleOverrides: {
          root: {
            paddingTop: 4,
            paddingBottom: 4,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontSize: '0.8125rem',
            minHeight: 36,
          },
        },
      },
      RaMenuItemLink: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            marginInline: 8,
            marginBlock: 2,
            paddingBlock: 7,
            paddingInline: 10,
            minHeight: 38,
            color: palette.text.secondary,
            '& .RaMenuItemLink-icon': {
              minWidth: 34,
              color: 'inherit',
              '& svg': {
                fontSize: 20,
              },
            },
            '& .MuiTypography-root': {
              fontWeight: 500,
              fontSize: '0.8125rem',
              letterSpacing: 0,
            },
            '&:hover': {
              backgroundColor: alpha(palette.primary.main, isDark ? 0.14 : 0.06),
              color: palette.text.primary,
            },
            '&.RaMenuItemLink-active': {
              backgroundColor: alpha(palette.primary.main, isDark ? 0.22 : 0.1),
              color: palette.primary.main,
              fontWeight: 600,
              '& .RaMenuItemLink-icon': {
                color: palette.primary.main,
              },
              '& .MuiTypography-root': {
                fontWeight: 600,
              },
            },
          },
        },
      },
      RaToggleThemeButton: {
        styleOverrides: {
          root: {
            color: palette.text.secondary,
            '& svg': {
              fontSize: 20,
            },
          },
        },
      },
      RaSidebar: {
        styleOverrides: {
          root: {
            '& .MuiPaper-root': {
              borderRight: `1px solid ${palette.divider}`,
            },
          },
        },
      },
      RaDatagrid: {
        styleOverrides: {
          root: {
            '& .RaDatagrid-headerCell': {
              fontWeight: 600,
              backgroundColor: isDark ? 'rgba(148, 163, 184, 0.06)' : '#f8fafc',
              padding: '10px 14px',
              fontSize: '0.75rem',
              color: palette.text.secondary,
              borderBottom: `1px solid ${palette.divider}`,
              whiteSpace: 'nowrap',
              '&:first-of-type': { paddingLeft: 20 },
              '&:last-of-type': { paddingRight: 20 },
            },
            '& .RaDatagrid-rowCell': {
              padding: '10px 14px',
              fontSize: '0.8125rem',
              lineHeight: 1.45,
              verticalAlign: 'middle',
              borderBottom: `1px solid ${palette.divider}`,
              '&:first-of-type': { paddingLeft: 20 },
              '&:last-of-type': { paddingRight: 20 },
            },
            '& .RaDatagrid-row': {
              transition: 'background-color 0.15s ease',
              '&:hover': {
                backgroundColor: alpha(palette.primary.main, isDark ? 0.1 : 0.04),
              },
            },
            '& .RaDatagrid-clickableRow': {
              cursor: 'pointer',
            },
            '& .RaDatagrid-checkbox': {
              padding: '10px 6px 10px 14px',
              width: 44,
            },
            '& .RaDatagrid-headerCheckbox': {
              padding: '10px 6px 10px 14px',
              width: 44,
            },
          },
        },
      },
      RaSimpleForm: {
        styleOverrides: {
          root: {
            '& .RaSimpleForm-toolbar': {
              marginBottom: 16,
            },
          },
        },
      },
    },
  };

  return createTheme(options);
};

export const theme = createAppTheme('light');
export const darkTheme = createAppTheme('dark');
