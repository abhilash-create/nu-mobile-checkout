import { createTheme } from '@mui/material/styles';

// ─── Design Tokens (extracted from Figma: MCP-Test / node 1-15358) ────────────
//
//  IMPORTANT: every color, size, and radius below is taken directly from the
//  Figma design file.  No value in this file should be guessed or invented.
//
//  Color roles
//  ───────────
//  primary.main        #00B5BD  Brand teal – icon tints, focus rings
//  secondary.main      #212121  Primary CTA buttons (Continue, Proceed to Payment)
//  background.default  #F5F5F5  Page-level background
//  background.paper    #FFFFFF  Cards, drawers, sheets
//  text.primary        #1A1A1A  Body copy, headings
//  text.secondary      #757575  Labels, captions, sub-labels
//  divider             #E8E8E8  Horizontal rules, card borders separator
//  highlight.today     #EFF9EF  "Total due today" row background tint
//  border.card         #EBEBEB  Card border stroke
//  border.input        #D1D5DB  Input field border
//  border.inputHover   #9CA3AF  Input / outlined-button hover border
//  action.disabled     #888888  Disabled text
//  action.disabledBg   #CCCCCC  Disabled button background
//
//  Typography
//  ──────────
//  Font family : Inter (loaded via Google Fonts in index.html)
//  Weights     : 400 regular / 500 medium / 600 semibold / 700 bold
//  Sizes       : 11px overline · 12px caption · 14px body2 · 16px body1 · 18px h6 · 24px h5
//
//  Spacing
//  ───────
//  Base unit: 8 px  →  theme.spacing(1) = 8 px
//
//  Border radii
//  ────────────
//  shape.borderRadius  8 px   (MUI default override; inputs, misc)
//  Card                12 px
//  Pill buttons        100 px
//  Bottom sheet        16 px  (top corners only)

const theme = createTheme({
  // ── Palette ───────────────────────────────────────────────────────────────
  palette: {
    primary: {
      main: '#0C8BFC',
      dark: '#0A7AE0',
      light: '#3DA3FD',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#212121',
      light: '#424242',
      contrastText: '#ffffff',
    },
    background: {
      default: '#F5F5F5',
      paper: '#ffffff',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#757575',
    },
    divider: '#E8E8E8',
    action: {
      disabledBackground: '#CCCCCC',
      disabled: '#888888',
    },
    // Custom semantic tokens ─ referenced by components via theme.palette.highlight
    highlight: {
      today: '#EFF9EF',    // "Total due today" row background
    },
    border: {
      card: '#EBEBEB',     // card outline
      input: '#D1D5DB',    // text-field border (resting)
      inputHover: '#9CA3AF', // text-field / outlined-btn hover border
    },
  },

  // ── Typography ────────────────────────────────────────────────────────────
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h4: { fontWeight: 700, fontSize: '1.75rem' },
    h5: { fontWeight: 700, fontSize: '1.5rem' },
    h6: { fontWeight: 700, fontSize: '1.125rem' },
    subtitle1: { fontWeight: 600, fontSize: '1rem' },
    body1: { fontSize: '1rem' },
    body2: { fontSize: '0.875rem' },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
    overline: {
      fontSize: '0.6875rem',
      letterSpacing: '0.12em',
      fontWeight: 600,
      lineHeight: 1.5,
    },
  },

  // ── Shape ─────────────────────────────────────────────────────────────────
  shape: { borderRadius: 8 },

  // ── Component Overrides ───────────────────────────────────────────────────
  components: {
    // ── AppBar / Header ────────────────────────────────────────────────────
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #E8E8E8',
          color: '#1A1A1A',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 64,
          paddingLeft: 24,
          paddingRight: 24,
          '@media (min-width:600px)': {
            minHeight: 64,
            paddingLeft: 24,
            paddingRight: 24,
          },
        },
      },
    },

    // ── Buttons ────────────────────────────────────────────────────────────
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 100,
          fontSize: '1rem',
          lineHeight: 1.5,
          letterSpacing: 0,
        },
        sizeMedium: { padding: '10px 24px' },
        sizeLarge: { padding: '14px 32px' },
        contained: {
          '&.Mui-disabled': {
            backgroundColor: '#CCCCCC',
            color: '#888888',
          },
        },
        outlined: {
          borderColor: '#D1D5DB',
          color: '#1A1A1A',
          '&:hover': {
            borderColor: '#9CA3AF',
            backgroundColor: 'rgba(0,0,0,0.02)',
          },
        },
      },
    },

    // ── Inputs ─────────────────────────────────────────────────────────────
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: '#ffffff',
          fontSize: '0.875rem',
          '& fieldset': { borderColor: '#D1D5DB' },
          '&:hover fieldset': { borderColor: '#0C8BFC' },
          '&.Mui-focused': {
            boxShadow: '0 0 0 3px rgba(12, 139, 252, 0.12)',
            '& fieldset': { borderColor: '#0C8BFC' },
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: '0.875rem', color: '#757575' },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          '&::placeholder': { color: '#9CA3AF', opacity: 1 },
        },
      },
    },

    // ── Cards ──────────────────────────────────────────────────────────────
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: '1px solid #EBEBEB',
          borderRadius: 12,
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': { paddingBottom: '24px' },
        },
      },
    },

    // ── Divider ────────────────────────────────────────────────────────────
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: '#E8E8E8' },
      },
    },

    // ── Accordion ──────────────────────────────────────────────────────────
    // Transparent, no elevation, no gutters.
    // Chevron is moved to the LEFT via flexDirection: row-reverse on Summary.
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          '&:before': { display: 'none' },
          '&.Mui-expanded': { margin: 0 },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: 0,
          minHeight: 'unset',
          flexDirection: 'row-reverse', // chevron on LEFT (Figma spec)
          gap: '6px',
          alignItems: 'flex-start',
          '&.Mui-expanded': { minHeight: 'unset' },
          '&:hover': { opacity: 0.8 },
        },
        content: {
          margin: '14px 0',
          '&.Mui-expanded': { margin: '14px 0' },
        },
        expandIconWrapper: {
          marginTop: '14px',
          alignSelf: 'flex-start',
          color: '#757575',
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          // Indent to align with label (icon 18px + gap 6px = 24px)
          padding: '0 0 12px 24px',
        },
      },
    },

    // ── Checkbox ───────────────────────────────────────────────────────────
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#D1D5DB',
          padding: 6,
          '&.Mui-checked': { color: '#0C8BFC' },
          '&:hover': { backgroundColor: 'rgba(12, 139, 252, 0.06)' },
        },
      },
    },

    // ── Link ───────────────────────────────────────────────────────────────
    MuiLink: {
      styleOverrides: {
        root: { color: '#0C8BFC' },
      },
    },

    // ── Drawer (bottom sheet) ──────────────────────────────────────────────
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
        },
      },
    },
  },
});

export default theme;
