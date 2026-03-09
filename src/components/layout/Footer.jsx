import {
  Box,
  Container,
  Divider,
  Grid,
  Link,
  Typography,
} from '@mui/material';

/**
 * FooterLinks – a single column of link items.
 */
function FooterLinks({ heading, links }) {
  return (
    <Box>
      <Typography
        variant="body2"
        fontWeight={700}
        color="text.primary"
        mb={2}
      >
        {heading}
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {links.map((label) => (
          <Box component="li" key={label} mb={1.25}>
            <Link
              href="#"
              underline="hover"
              variant="body2"
              color="text.secondary"
              sx={{ '&:hover': { color: 'text.primary' } }}
            >
              {label}
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

/**
 * AppStoreBadge – minimal text badge matching Figma.
 * Replaces the image asset with a styled pill so no external file is needed.
 */
function AppStoreBadge({ label, sub }) {
  return (
    <Box
      component="a"
      href="#"
      aria-label={label}
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 0.75,
        border: '1px solid',
        borderColor: 'border.card',
        borderRadius: 2,
        textDecoration: 'none',
        minWidth: 120,
        bgcolor: 'background.paper',
        '&:hover': { borderColor: 'border.inputHover' },
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem', letterSpacing: '0.05em' }}>
        {sub}
      </Typography>
      <Typography variant="body2" fontWeight={700} color="text.primary">
        {label}
      </Typography>
    </Box>
  );
}

// ─── Static link data (mirrors Figma) ─────────────────────────────────────────

const SERVICES_LINKS = [
  'Shop Plans',
  'Shop Phones',
  'International Services',
  'Coverage Check',
];

const POLICY_LINKS = [
  'Hearing Aid Compatibility Policy',
  'Return and Refund Policy for New Device',
  'Terms and Conditions',
  'Privacy Policy',
];

const HELP_LINKS = [
  'Contact Us',
  'Broadband Facts',
  'Safe Connections Act',
  'Frequently Asked Questions',
];

/**
 * Footer – site-wide bottom section.
 *
 * All token references come from the MUI theme — no hardcoded colours:
 *   • background     background.paper  #ffffff
 *   • border-top     divider           #E8E8E8
 *   • body text      text.secondary    #757575
 *   • headings       text.primary      #1A1A1A
 *   • link hover     text.primary
 *
 * Layout (Figma):
 *   ┌──────────────────────────────────────────────────────────────────────┐
 *   │  [Nu logo]   Explore Our Services   Policies   Help & Information   │
 *   │              Shop Plans             …           …                   │
 *   ├──────────────────────────────────────────────────────────────────────┤
 *   │  © 2025 Nu Mobile…                    [Google Play]  [App Store]    │
 *   └──────────────────────────────────────────────────────────────────────┘
 */
function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>

          {/* ── Logo column ───────────────────────────────────────────── */}
          <Grid item xs={12} md={3}>
            <Box display="flex" alignItems="center" gap={0.75} mb={1}>
              {/* Teal brand mark */}
              <Box
                component="svg"
                width={36}
                height={36}
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="nu-grad-footer" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00B5BD" />
                    <stop offset="100%" stopColor="#33C4CB" />
                  </linearGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="url(#nu-grad-footer)" />
                <path d="M8 22V10h4l6 8v-8h4v12h-4L12 14v8H8z" fill="#ffffff" />
              </Box>
              <Typography
                component="span"
                variant="overline"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.6875rem',
                  letterSpacing: '0.18em',
                  fontWeight: 700,
                }}
              >
                MOBILE
              </Typography>
            </Box>
          </Grid>

          {/* ── Link columns ─────────────────────────────────────────── */}
          <Grid item xs={12} sm={4} md={3}>
            <FooterLinks heading="Explore Our Services" links={SERVICES_LINKS} />
          </Grid>
          <Grid item xs={12} sm={4} md={3}>
            <FooterLinks heading="Policies" links={POLICY_LINKS} />
          </Grid>
          <Grid item xs={12} sm={4} md={3}>
            <FooterLinks heading="Help & Information" links={HELP_LINKS} />
          </Grid>

        </Grid>
      </Container>

      {/* ── Bottom bar ──────────────────────────────────────────────── */}
      <Divider />
      <Container maxWidth="lg" sx={{ py: 2.5, px: { xs: 2, sm: 3, md: 4 } }}>
        <Box
          display="flex"
          flexDirection={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          gap={2}
        >
          <Typography variant="caption" color="text.secondary">
            © 2025 Nu Mobile. All rights reserved. This mobile service is provided by{' '}
            <Typography component="span" variant="caption" fontWeight={700} color="text.primary">
              That&apos;s My Mobile.
            </Typography>
          </Typography>

          <Box display="flex" gap={1.5}>
            <AppStoreBadge sub="GET IT ON" label="Google Play" />
            <AppStoreBadge sub="Download on the" label="App Store" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
