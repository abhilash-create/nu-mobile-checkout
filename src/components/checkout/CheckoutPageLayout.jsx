import PropTypes from 'prop-types';
import { Box, Container, Grid } from '@mui/material';

/**
 * CheckoutPageLayout – structural wrapper for all checkout screens.
 *
 * Provides:
 *   • A full-height page background matching the Figma page fill (#F5F5F5)
 *   • A centred, max-width Container with responsive horizontal padding
 *   • A two-column Grid at md+ (7/5 split) that collapses to a single column
 *     on xs/sm — matching the Figma desktop and mobile frames
 *
 * Header and Footer are rendered by the app shell outside this component.
 *
 * @param {React.ReactNode} leftContent  - Checkout form / left column
 * @param {React.ReactNode} rightContent - Order summary / right column (desktop)
 * @param {React.ReactNode} footer       - Sticky bar or other fixed footer (mobile)
 */
const CheckoutPageLayout = ({ leftContent, rightContent, footer }) => (
  <Box
    component="main"
    sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}
  >
    <Container
      maxWidth="lg"
      sx={{
        pt: { xs: 3, md: 6 },
        // Reserve space at the bottom for the sticky payment bar on mobile
        pb: { xs: '120px', md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Grid container spacing={{ xs: 2, md: 4 }} alignItems="flex-start">

        {/* ── Left column (12 cols on mobile, 7 on desktop) ─────────────── */}
        <Grid item xs={12} md={7}>
          {leftContent}
        </Grid>

        {/* ── Right column: visible only at md+ ─────────────────────────── */}
        {rightContent && (
          <Grid
            item
            xs={12}
            md={5}
            sx={{ display: { xs: 'none', md: 'block' } }}
          >
            {rightContent}
          </Grid>
        )}

      </Grid>
    </Container>

    {/* ── Fixed footer slot (StickyPaymentBar on mobile) ────────────────── */}
    {footer}
  </Box>
);

CheckoutPageLayout.propTypes = {
  leftContent: PropTypes.node.isRequired,
  rightContent: PropTypes.node,
  footer: PropTypes.node,
};

export default CheckoutPageLayout;
