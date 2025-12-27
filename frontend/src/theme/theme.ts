import { createTheme, keyframes } from '@mui/material/styles';

// Animaciones personalizadas
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0d9488', // Teal distintivo
      light: '#14b8a6',
      dark: '#0f766e',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f97316', // Orange coral vibrante
      light: '#fb923c',
      dark: '#ea580c',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8fafb', // Gris azulado muy suave
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b', // Slate oscuro
      secondary: '#64748b',
    },
    error: {
      main: '#e11d48', // Rose
      light: '#fb7185',
      dark: '#be123c',
    },
    warning: {
      main: '#eab308', // Yellow
      light: '#facc15',
      dark: '#ca8a04',
    },
    info: {
      main: '#0ea5e9', // Sky
      light: '#38bdf8',
      dark: '#0284c7',
    },
    success: {
      main: '#22c55e', // Green
      light: '#4ade80',
      dark: '#16a34a',
    },
    divider: 'rgba(30, 41, 59, 0.08)',
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3.5rem',
      lineHeight: 1.1,
      letterSpacing: '-0.03em',
      color: '#1e293b',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      color: '#1e293b',
    },
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      color: '#1e293b',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      color: '#1e293b',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.5,
      color: '#1e293b',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5,
      color: '#1e293b',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: '#334155',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: '#64748b',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '@keyframes fadeInUp': {
          from: {
            opacity: 0,
            transform: 'translateY(20px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9375rem',
          padding: '10px 24px',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: 'none',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)',
          color: '#ffffff',
          boxShadow: '0 2px 8px rgba(13, 148, 136, 0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
            boxShadow: '0 4px 16px rgba(13, 148, 136, 0.4)',
          },
          '&:disabled': {
            background: '#cbd5e1',
            color: '#ffffff',
            boxShadow: 'none',
          },
        },
        outlined: {
          borderColor: '#0d9488',
          borderWidth: '1.5px',
          color: '#0d9488',
          backgroundColor: 'transparent',
          '&:hover': {
            borderColor: '#0f766e',
            backgroundColor: 'rgba(13, 148, 136, 0.08)',
            borderWidth: '1.5px',
          },
        },
        text: {
          color: '#0d9488',
          '&:hover': {
            backgroundColor: 'rgba(13, 148, 136, 0.08)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#ffffff',
          border: '1px solid rgba(30, 41, 59, 0.06)',
          borderRadius: 16,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.04)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'fadeInUp 0.4s ease-out',
          '&:hover': {
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            borderColor: 'rgba(13, 148, 136, 0.2)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#ffffff !important',
            color: '#1e293b !important',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '& input': {
              color: '#1e293b !important',
              backgroundColor: 'transparent !important',
            },
            '& fieldset': {
              borderColor: 'rgba(30, 41, 59, 0.16)',
              borderWidth: '1.5px',
            },
            '&:hover': {
              backgroundColor: '#ffffff !important',
              '& input': {
                color: '#1e293b !important',
                backgroundColor: 'transparent !important',
              },
            },
            '&:hover fieldset': {
              borderColor: 'rgba(13, 148, 136, 0.5)',
            },
            '&.Mui-focused': {
              backgroundColor: '#ffffff !important',
              '& input': {
                color: '#1e293b !important',
                backgroundColor: 'transparent !important',
              },
            },
            '&.Mui-focused fieldset': {
              borderColor: '#0d9488',
              borderWidth: '2px',
              boxShadow: '0 0 0 3px rgba(13, 148, 136, 0.1)',
            },
            '&.Mui-disabled': {
              backgroundColor: 'rgba(0, 0, 0, 0.04) !important',
              '& input': {
                color: 'rgba(0, 0, 0, 0.38) !important',
              },
            },
          },
          '& .MuiInputBase-input': {
            color: '#1e293b !important',
            backgroundColor: 'transparent !important',
          },
          '& .MuiInputLabel-root': {
            color: '#64748b',
            '&.Mui-focused': {
              color: '#0d9488',
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff !important',
          color: '#1e293b !important',
          '& input': {
            color: '#1e293b !important',
            backgroundColor: 'transparent !important',
          },
          '&:hover': {
            backgroundColor: '#ffffff !important',
            '& input': {
              color: '#1e293b !important',
              backgroundColor: 'transparent !important',
            },
          },
          '&.Mui-focused': {
            backgroundColor: '#ffffff !important',
            '& input': {
              color: '#1e293b !important',
              backgroundColor: 'transparent !important',
            },
          },
        },
        input: {
          color: '#1e293b !important',
          backgroundColor: 'transparent !important',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.9)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
          borderBottom: '1px solid rgba(30, 41, 59, 0.06)',
          backdropFilter: 'blur(12px)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(13, 148, 136, 0.1)',
          border: '1px solid rgba(13, 148, 136, 0.2)',
          color: '#0d9488',
          fontWeight: 500,
          borderRadius: 8,
          height: 28,
          '&:hover': {
            backgroundColor: 'rgba(13, 148, 136, 0.15)',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(13, 148, 136, 0.5)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#0d9488',
            borderWidth: '2px',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
        standardSuccess: {
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          color: '#16a34a',
          border: '1px solid rgba(34, 197, 94, 0.2)',
        },
        standardError: {
          backgroundColor: 'rgba(225, 29, 72, 0.1)',
          color: '#be123c',
          border: '1px solid rgba(225, 29, 72, 0.2)',
        },
        standardWarning: {
          backgroundColor: 'rgba(234, 179, 8, 0.1)',
          color: '#ca8a04',
          border: '1px solid rgba(234, 179, 8, 0.2)',
        },
        standardInfo: {
          backgroundColor: 'rgba(14, 165, 233, 0.1)',
          color: '#0284c7',
          border: '1px solid rgba(14, 165, 233, 0.2)',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#1e293b',
          borderRadius: 8,
          fontSize: '0.75rem',
          padding: '8px 12px',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: 'rgba(13, 148, 136, 0.08)',
            transform: 'scale(1.05)',
          },
        },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.08)',
    '0 1px 3px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.08)',
    '0 2px 6px rgba(0, 0, 0, 0.06), 0 4px 8px rgba(0, 0, 0, 0.08)',
    '0 4px 12px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 8px 24px rgba(0, 0, 0, 0.1), 0 16px 32px rgba(0, 0, 0, 0.06)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  ],
});
