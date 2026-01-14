import { createTheme } from '@mui/material/styles';

// Paleta de colores moderna para DST-UH
const colors = {
  borgundy: {
    main: '#4E0101',        // Color principal (más oscuro y elegante)
    light: '#7A1C1C',       // Borgundy claro
    dark: '#3A0000',        // Borgundy oscuro
    contrast: '#FFFFFF',    // Texto sobre borgundy
  },
  tan: {
    main: '#D2B48C',        // Beige principal
    light: '#E8D5B7',       // Beige claro
    dark: '#B89A6B',        // Beige oscuro
    contrast: '#4E0101',    // Texto sobre beige
  },
  sapphire: {
    main: '#3C5070',        // Azul profesional
    light: '#5D7B9C',       // Sapphire claro
    dark: '#2A3A52',        // Sapphire oscuro
    contrast: '#FFFFFF',
  },
  swanWhite: {
    main: '#F5F0E9',        // Blanco cálido para fondos
    light: '#FFFFFF',       // Blanco puro
    dark: '#E5E0D9',        // Blanco cálido oscuro
    contrast: '#4E0101',
  },
  shellstone: {
    main: '#D9CBC2',        // Beige-gris para detalles
    light: '#E8DDD6',
    dark: '#C4B4AA',
    contrast: '#4E0101',
  },
  success: {
    main: '#2E7D32',
    light: '#4CAF50',
    dark: '#1B5E20',
  },
  warning: {
    main: '#ED6C02',
    light: '#FF9800',
    dark: '#E65100',
  },
  error: {
    main: '#D32F2F',
    light: '#EF5350',
    dark: '#C62828',
  },
  info: {
    main: '#0288D1',
    light: '#03A9F4',
    dark: '#01579B',
  },
  greyScale: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  }
};

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.borgundy.main,
      light: colors.borgundy.light,
      dark: colors.borgundy.dark,
      contrastText: colors.borgundy.contrast,
    },
    secondary: {
      main: colors.tan.main,
      light: colors.tan.light,
      dark: colors.tan.dark,
      contrastText: colors.tan.contrast,
    },
    background: {
      default: colors.swanWhite.light,    // Fondo principal blanco
      paper: colors.swanWhite.main,       // Cards/paneles en blanco cálido
    },
    text: {
      primary: colors.greyScale[900],
      secondary: colors.greyScale[700],
      disabled: colors.greyScale[500],
    },
    divider: colors.greyScale[200],
    error: colors.error,
    warning: colors.warning,
    info: colors.info,
    success: colors.success,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      color: colors.borgundy.main,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.3,
      color: colors.borgundy.main,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: colors.borgundy.main,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: colors.borgundy.main,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: colors.borgundy.main,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: colors.borgundy.main,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.greyScale[700],
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.greyScale[700],
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      color: colors.greyScale[800],
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: colors.greyScale[700],
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '0.875rem',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
      color: colors.greyScale[600],
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: colors.greyScale[600],
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(0, 0, 0, 0.05)',
    '0px 4px 8px rgba(0, 0, 0, 0.07)',
    '0px 6px 12px rgba(0, 0, 0, 0.08)',
    '0px 8px 16px rgba(0, 0, 0, 0.09)',
    '0px 10px 20px rgba(0, 0, 0, 0.1)',
    '0px 12px 24px rgba(0, 0, 0, 0.11)',
    '0px 14px 28px rgba(0, 0, 0, 0.12)',
    '0px 16px 32px rgba(0, 0, 0, 0.13)',
    '0px 18px 36px rgba(0, 0, 0, 0.14)',
    '0px 20px 40px rgba(0, 0, 0, 0.15)',
    '0px 22px 44px rgba(0, 0, 0, 0.16)',
    '0px 24px 48px rgba(0, 0, 0, 0.17)',
    '0px 26px 52px rgba(0, 0, 0, 0.18)',
    '0px 28px 56px rgba(0, 0, 0, 0.19)',
    '0px 30px 60px rgba(0, 0, 0, 0.2)',
    '0px 32px 64px rgba(0, 0, 0, 0.21)',
    '0px 34px 68px rgba(0, 0, 0, 0.22)',
    '0px 36px 72px rgba(0, 0, 0, 0.23)',
    '0px 38px 76px rgba(0, 0, 0, 0.24)',
    '0px 40px 80px rgba(0, 0, 0, 0.25)',
    '0px 42px 84px rgba(0, 0, 0, 0.26)',
    '0px 44px 88px rgba(0, 0, 0, 0.27)',
    '0px 46px 92px rgba(0, 0, 0, 0.28)',
    '0px 48px 96px rgba(0, 0, 0, 0.29)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-1px)',
          },
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${colors.borgundy.main} 0%, ${colors.borgundy.dark} 100%)`,
          boxShadow: '0 4px 12px rgba(78, 1, 1, 0.3)',
          '&:hover': {
            background: `linear-gradient(135deg, ${colors.borgundy.dark} 0%, ${colors.borgundy.main} 100%)`,
            boxShadow: '0 6px 16px rgba(78, 1, 1, 0.4)',
          },
        },
        outlinedPrimary: {
          borderColor: colors.borgundy.main,
          color: colors.borgundy.main,
          borderWidth: 2,
          '&:hover': {
            borderColor: colors.borgundy.dark,
            backgroundColor: 'rgba(78, 1, 1, 0.04)',
            borderWidth: 2,
          },
        },
        textPrimary: {
          color: colors.borgundy.main,
          '&:hover': {
            backgroundColor: 'rgba(78, 1, 1, 0.08)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          transition: 'all 0.3s ease',
          backgroundColor: colors.swanWhite.main,
          '&:hover': {
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: colors.swanWhite.main,
        },
        elevation1: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
        },
        elevation2: {
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
        },
        elevation3: {
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.swanWhite.light,
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${colors.greyScale[200]}`,
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.swanWhite.light,
          borderRight: `1px solid ${colors.greyScale[200]}`,
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: '4px 8px',
          '&.Mui-selected': {
            backgroundColor: 'rgba(78, 1, 1, 0.08)',
            borderLeft: `3px solid ${colors.borgundy.main}`,
            '&:hover': {
              backgroundColor: 'rgba(78, 1, 1, 0.12)',
            },
          },
          '&:hover': {
            backgroundColor: 'rgba(78, 1, 1, 0.04)',
          },
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: colors.swanWhite.main,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: 'rgba(245, 240, 233, 0.8)',
          fontWeight: 600,
          color: colors.borgundy.main,
          borderBottom: `2px solid ${colors.tan.main}`,
        },
        body: {
          borderBottom: `1px solid ${colors.greyScale[200]}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
        filledPrimary: {
          backgroundColor: colors.borgundy.main,
          color: colors.borgundy.contrast,
        },
        outlinedPrimary: {
          borderColor: colors.borgundy.main,
          color: colors.borgundy.main,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: colors.swanWhite.light,
            borderRadius: 12,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: colors.borgundy.light,
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: colors.borgundy.main,
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: colors.swanWhite.light,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid',
        },
        standardSuccess: {
          backgroundColor: 'rgba(46, 125, 50, 0.08)',
          borderColor: colors.success.light,
          color: colors.success.dark,
        },
        standardError: {
          backgroundColor: 'rgba(211, 47, 47, 0.08)',
          borderColor: colors.error.light,
          color: colors.error.dark,
        },
        standardWarning: {
          backgroundColor: 'rgba(237, 108, 2, 0.08)',
          borderColor: colors.warning.light,
          color: colors.warning.dark,
        },
        standardInfo: {
          backgroundColor: 'rgba(2, 136, 209, 0.08)',
          borderColor: colors.info.light,
          color: colors.info.dark,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: colors.greyScale[200],
        },
        bar: {
          borderRadius: 10,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          backgroundColor: colors.greyScale[200],
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: colors.greyScale[800],
          borderRadius: 8,
          fontSize: '0.75rem',
          padding: '8px 12px',
        },
      },
    },
  },
});