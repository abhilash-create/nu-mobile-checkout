import PropTypes from 'prop-types';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
} from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import TertiaryButton from '../ui/TertiaryButton';

/**
 * NuLogo – inline SVG reproducing the "Nu Mobile" wordmark from Figma.
 *
 * The "Nu" glyph uses the brand teal gradient; "MOBILE" is text.secondary.
 * No external image dependency — all values come from the palette.
 */
function NuLogo() {
  return (
    <Box display="flex" alignItems="center" gap={0.75} sx={{ textDecoration: 'none' }} component="a" href="/">
      {/* "Nu" glyph — simplified teal rounded mark */}
      <Box
        component="svg"
        width={32}
        height={32}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nu-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00B5BD" />
            <stop offset="100%" stopColor="#33C4CB" />
          </linearGradient>
        </defs>
        {/* Rounded "n" shape */}
        <rect width="32" height="32" rx="8" fill="url(#nu-grad)" />
        <path
          d="M8 22V10h4l6 8v-8h4v12h-4L12 14v8H8z"
          fill="#ffffff"
        />
      </Box>

      <Typography
        component="span"
        variant="overline"
        sx={{
          color: 'text.secondary',
          fontSize: '0.6875rem',
          letterSpacing: '0.18em',
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        MOBILE
      </Typography>
    </Box>
  );
}

/**
 * Header – site-wide top navigation bar.
 *
 * All tokens come from the MUI theme (AppBar + Toolbar overrides):
 *   • background     background.paper  #ffffff
 *   • border-bottom  divider           #E8E8E8
 *   • height         64 px             (MuiToolbar override)
 *   • padding        0 24 px           (MuiToolbar override)
 *
 * Layout (Figma desktop & mobile):
 *   [Nu Mobile logo]  ─────  [Checkout]  ─────  [🛍] [Sign In]
 *
 * @param {string}   pageTitle  - Centre label (defaults to "Checkout")
 * @param {Function} onSignIn   - Called when Sign In is tapped
 * @param {Function} onCart     - Called when cart icon is tapped
 */
function Header({ pageTitle, onSignIn, onCart, user }) {
  // Derive a display name: use explicit name, or first part of email
  const displayName = user?.name
    || (user?.email ? user.email.split('@')[0] : null);
  return (
    <AppBar position="sticky" component="header">
      <Toolbar>
        {/* ── Left: Nu Mobile logo ──────────────────────────── */}
        <NuLogo />

        {/* ── Centre: page title ────────────────────────────── */}
        <Typography
          variant="body1"
          fontWeight={700}
          color="text.primary"
          sx={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          {pageTitle}
        </Typography>

        {/* ── Right: cart + sign-in ─────────────────────────── */}
        <Box display="flex" alignItems="center" gap={0.5} ml="auto">
          <IconButton
            onClick={onCart}
            aria-label="Shopping cart"
            size="small"
            sx={{ color: 'text.primary' }}
          >
            <ShoppingBagOutlinedIcon fontSize="small" />
          </IconButton>

          {displayName ? (
            /* Authenticated: avatar + user name */
            <Box display="flex" alignItems="center" gap={0.5}>
              <AccountCircleIcon sx={{ color: 'primary.main', fontSize: 22 }} />
              <Typography
                variant="body2"
                fontWeight={600}
                color="primary.main"
                sx={{ whiteSpace: 'nowrap' }}
              >
                {displayName}
              </Typography>
            </Box>
          ) : (
            /* Unauthenticated: Sign In button */
            <TertiaryButton
              onClick={onSignIn}
              size="small"
              startIcon={<AccountCircleOutlinedIcon fontSize="small" />}
              sx={{ color: 'text.primary', fontWeight: 600 }}
            >
              Sign In
            </TertiaryButton>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

Header.propTypes = {
  pageTitle: PropTypes.string,
  onSignIn: PropTypes.func,
  onCart: PropTypes.func,
  /** Authenticated user object. When set, replaces "Sign In" with avatar + name. */
  user: PropTypes.shape({
    email: PropTypes.string,
    name: PropTypes.string,
  }),
};

Header.defaultProps = {
  pageTitle: 'Checkout',
};

export default Header;
