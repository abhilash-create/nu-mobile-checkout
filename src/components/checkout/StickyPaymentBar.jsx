import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Drawer,
  Divider,
  IconButton,
} from '@mui/material';
import PrimaryButton from '../ui/PrimaryButton';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import CloseIcon from '@mui/icons-material/Close';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

import ChargesAccordion from './ChargesAccordion';
import PromoCodeInput from './PromoCodeInput';

/* ─── Shared formatter ───────────────────────────────────────────────────── */

const fmt = (n) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ─── BottomSheetContent ─────────────────────────────────────────────────── */

/**
 * Internal component rendered inside the MUI Drawer.
 *
 * Layout (top → bottom):
 *   1. Drag handle
 *   2. "Order summary" header + close button
 *   3. Monthly plan price row
 *   4. Divider
 *   5. Plan charges accordion
 *   6. Device charges accordion
 *   7. One-time charges accordion
 *   8. Total due today highlight row
 *   9. Promo code input
 *  10. Proceed to Payment CTA
 *  11. Stripe trust badge
 */
const BottomSheetContent = ({
  orderData,
  onPromoApply,
  onProceedToPayment,
  proceedEnabled,
  onClose,
}) => {
  const { planCharges, deviceCharges, taxesAndFees, totalDueToday } = orderData;

  return (
    <Box
      role="dialog"
      aria-label="Order summary"
      sx={{ display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}
    >
      {/* ── Drag handle ─────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          pt: 1.5,
          pb: 0.5,
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 4,
            borderRadius: 2,
            backgroundColor: '#E0E0E0',
          }}
        />
      </Box>

      {/* ── Sheet header ──────────────────────────────────────────────── */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        px={2.5}
        pt={1}
        pb={1.5}
        flexShrink={0}
      >
        <Typography variant="h6" fontWeight={700}>
          Order summary
        </Typography>
        <IconButton
          onClick={onClose}
          size="small"
          aria-label="Close order summary"
          sx={{ color: 'text.secondary' }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider />

      {/* ── Scrollable body ───────────────────────────────────────────── */}
      <Box sx={{ overflowY: 'auto', flex: 1, px: 2.5, py: 2 }}>

        {/* Monthly plan price row */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={1.5}
        >
          <Box>
            <Typography variant="body2" fontWeight={500} color="text.primary">
              Monthly plan
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Billed every month
            </Typography>
          </Box>
          <Box textAlign="right">
            <Typography variant="body2" fontWeight={700} color="text.primary" component="span">
              {fmt(planCharges.total)}
            </Typography>
            <Typography variant="caption" color="text.secondary" component="span" sx={{ ml: 0.25 }}>
              /mo
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 0.5 }} />

        {/* ── Plan charges accordion ──────────────────────────────────── */}
        <ChargesAccordion
          title="Plan charges"
          subtitle="Monthly recurring"
          total={fmt(planCharges.total)}
          lineItems={planCharges.lineItems}
          defaultExpanded={false}
          showDivider
        />

        {/* ── Device charges accordion ────────────────────────────────── */}
        <ChargesAccordion
          title="Device charges"
          subtitle="One-time payment"
          total={fmt(deviceCharges.total)}
          lineItems={deviceCharges.lineItems}
          defaultExpanded={false}
          showDivider
        />

        {/* ── One-time charges accordion ──────────────────────────────────── */}
        <ChargesAccordion
          title="One-time charges"
          total={fmt(taxesAndFees.total)}
          lineItems={taxesAndFees.lineItems}
          defaultExpanded={false}
          showDivider={false}
        />

        {/* ── Total due today highlight row ───────────────────────────── */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          px={2}
          py={1.5}
          mt={1}
          mb={2.5}
          sx={{ backgroundColor: '#EFF9EF', borderRadius: 1 }}
          role="region"
          aria-label="Total due today"
        >
          <Typography variant="body2" fontWeight={600} color="text.primary">
            Total due today
          </Typography>
          <Typography variant="body2" fontWeight={700} color="text.primary">
            {fmt(totalDueToday)}
          </Typography>
        </Box>

        {/* ── Promo code ──────────────────────────────────────────────── */}
        <Box mb={3}>
          <PromoCodeInput onApply={onPromoApply} />
        </Box>

        {/* ── CTA ─────────────────────────────────────────────────────── */}
        <PrimaryButton
          color="secondary"
          fullWidth
          disabled={!proceedEnabled}
          onClick={() => {
            onClose();
            onProceedToPayment?.();
          }}
          aria-label="Proceed to Payment"
          sx={{ borderRadius: '100px', py: 1.5, fontWeight: 600, fontSize: '1rem', mb: 1.5 }}
        >
          Proceed to Payment
        </PrimaryButton>

        {/* Stripe trust badge */}
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap={0.5}
          mb={2}
        >
          <LockOutlinedIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            Secure checkout powered by Stripe
          </Typography>
        </Box>

      </Box>
    </Box>
  );
};

BottomSheetContent.propTypes = {
  orderData: PropTypes.object.isRequired,
  onPromoApply: PropTypes.func,
  onProceedToPayment: PropTypes.func,
  proceedEnabled: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
};

/* ─── StickyPaymentBar ───────────────────────────────────────────────────── */

/**
 * StickyPaymentBar – mobile-only fixed footer bar.
 *
 * Behaviour
 * ─────────
 * • Fixed to the bottom of the viewport on xs/sm only (hidden at md+).
 * • Shows "COMPLETE REQUIRED FIELDS" hint when `isComplete` is false.
 * • Shows total due today + a Proceed to Payment CTA in the bar itself.
 * • Tapping the price / arrow area opens a MUI Drawer (anchor="bottom")
 *   containing the full order summary, promo input, and a second CTA.
 *
 * Props
 * ─────
 * @param {number}   totalDueToday       - Raw numeric total to display
 * @param {object}   orderData           - Full order data passed to the sheet
 * @param {Function} onPromoApply        - Promo handler for sheet's input
 * @param {Function} onProceedToPayment  - Payment navigation callback
 * @param {boolean}  proceedEnabled      - Enable/disable payment CTAs
 * @param {boolean}  isComplete          - Show/hide "complete fields" hint
 */
const StickyPaymentBar = ({
  totalDueToday,
  orderData,
  onPromoApply,
  onProceedToPayment,
  proceedEnabled,
  isComplete,
}) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      {/* ── Fixed bottom bar ────────────────────────────────────────── */}
      <Box
        component="footer"
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#ffffff',
          borderTop: '1px solid #E8E8E8',
          zIndex: (theme) => theme.zIndex.appBar,
          // Only visible on xs/sm – hidden at md+
          display: { xs: 'block', md: 'none' },
        }}
        aria-label="Payment summary"
      >
        {/* "Complete required fields" hint strip */}
        {!isComplete && (
          <Box
            sx={{
              backgroundColor: '#F5F5F5',
              borderBottom: '1px solid #E8E8E8',
              px: 2,
              py: 0.75,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ fontSize: '0.6rem', letterSpacing: '0.14em' }}
            >
              COMPLETE REQUIRED FIELDS
            </Typography>
          </Box>
        )}

        {/* Price + CTA row */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          px={2}
          py={1.5}
          gap={2}
        >
          {/* Tappable price area → opens bottom sheet */}
          <Box
            component="button"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            aria-label={`Due today ${fmt(totalDueToday)}. Tap to view order summary.`}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              background: 'none',
              border: 'none',
              p: 0,
              cursor: 'pointer',
              flexShrink: 0,
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                borderRadius: '4px',
              },
            }}
          >
            <Box textAlign="left">
              <Typography
                variant="overline"
                color="text.secondary"
                display="block"
                sx={{ fontSize: '0.6rem', letterSpacing: '0.12em', lineHeight: 1.2 }}
              >
                DUE TODAY
              </Typography>
              <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
                {fmt(totalDueToday)}
              </Typography>
            </Box>
            <KeyboardArrowUpIcon sx={{ color: 'text.secondary', mt: 0.5 }} />
          </Box>

          {/* Proceed to Payment CTA */}
          <PrimaryButton
            color="secondary"
            disabled={!proceedEnabled}
            onClick={onProceedToPayment}
            aria-label="Proceed to Payment"
            sx={{ borderRadius: '100px', py: 1.25, px: 2.5, fontWeight: 600, fontSize: '0.9375rem', whiteSpace: 'nowrap' }}
          >
            Proceed to Payment
          </PrimaryButton>
        </Box>
      </Box>

      {/* ── Bottom sheet Drawer ──────────────────────────────────────── */}
      <Drawer
        anchor="bottom"
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        // Keep drawer hidden above md so it never accidentally shows on desktop
        sx={{ display: { xs: 'block', md: 'none' } }}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            maxHeight: '90vh',
            overflow: 'hidden',
          },
        }}
        ModalProps={{ keepMounted: false }}
      >
        <BottomSheetContent
          orderData={orderData}
          onPromoApply={onPromoApply}
          onProceedToPayment={onProceedToPayment}
          proceedEnabled={proceedEnabled}
          onClose={() => setSheetOpen(false)}
        />
      </Drawer>
    </>
  );
};

StickyPaymentBar.propTypes = {
  /** Raw numeric total due today */
  totalDueToday: PropTypes.number.isRequired,
  /** Full order data forwarded to the bottom sheet */
  orderData: PropTypes.shape({
    planCharges: PropTypes.shape({
      total: PropTypes.number.isRequired,
      lineItems: PropTypes.array,
    }).isRequired,
    deviceCharges: PropTypes.shape({
      total: PropTypes.number.isRequired,
      lineItems: PropTypes.array,
    }).isRequired,
    taxesAndFees: PropTypes.shape({
      total: PropTypes.number.isRequired,
      lineItems: PropTypes.array,
    }).isRequired,
    totalDueToday: PropTypes.number.isRequired,
  }).isRequired,
  /** Promo code handler – (code, { onSuccess, onError }) */
  onPromoApply: PropTypes.func,
  onProceedToPayment: PropTypes.func,
  /** When true, Proceed to Payment becomes active */
  proceedEnabled: PropTypes.bool,
  /** When false, "COMPLETE REQUIRED FIELDS" hint is shown */
  isComplete: PropTypes.bool,
};

StickyPaymentBar.defaultProps = {
  proceedEnabled: false,
  isComplete: false,
};

export default StickyPaymentBar;
