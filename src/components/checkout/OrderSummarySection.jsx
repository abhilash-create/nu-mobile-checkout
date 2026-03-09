import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider, Switch } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useTheme } from '@mui/material/styles';

import PrimaryButton from '../ui/PrimaryButton';
import ChargesAccordion from './ChargesAccordion';
import PromoCodeInput from './PromoCodeInput';

/**
 * OrderSummarySection – order breakdown shared by the desktop right column
 * and the mobile bottom sheet.
 *
 * Design system usage
 * ───────────────────
 *  ChargesAccordion  collapsible charge rows (uses DSAccordion internally)
 *  PromoCodeInput    uses DSTextField + PrimaryButton
 *  PrimaryButton     "Proceed to Payment" — color="secondary" → #212121
 *
 *  The "Total due today" highlight uses palette.highlight.today (#EFF9EF)
 *  referenced via theme — not hardcoded.
 */
function OrderSummarySection({
  orderData,
  onPromoApply,
  onProceedToPayment,
  hidePaymentButton,
  proceedEnabled,
  showAutoPay,
}) {
  const theme = useTheme();
  const [autoPay, setAutoPay] = useState(true);
  const { planCharges, deviceCharges, taxesAndFees, totalDueToday } = orderData;

  const fmt = (n) =>
    `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <Box>
      {/* ── Header ────────────────────────────────────────── */}
      <Typography variant="h6" fontWeight={700} mb={2}>
        Order summary
      </Typography>
      <Divider />

      {/* ── Charge accordions ─────────────────────────────── */}
      <ChargesAccordion
        title="Plan charges"
        subtitle="Monthly recurring"
        total={fmt(planCharges.total)}
        lineItems={planCharges.lineItems}
        defaultExpanded
        showDivider
      />

      <ChargesAccordion
        title="Device charges"
        subtitle="One-time payment"
        total={fmt(deviceCharges.total)}
        lineItems={deviceCharges.lineItems}
        defaultExpanded
        showDivider
      />

      <ChargesAccordion
        title="One-time charges"
        total={fmt(taxesAndFees.total)}
        lineItems={taxesAndFees.lineItems}
        defaultExpanded={false}
        showDivider={false}
      />

      {/* ── Total due today ───────────────────────────────── */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        px={2}
        py={1.5}
        mt={1}
        mb={2.5}
        sx={{
          // Token reference: palette.highlight.today = #EFF9EF
          backgroundColor: theme.palette.highlight.today,
          borderRadius: `${theme.shape.borderRadius}px`,
        }}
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

      {/* ── Promo code ───────────────────────────────────── */}
      <Box mb={2}>
        <PromoCodeInput onApply={onPromoApply} />
      </Box>

      {/* ── Auto-pay toggle (AccountOwnerPage only) ───────── */}
      {showAutoPay && (
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          px={1.5}
          py={1.25}
          mb={2}
          sx={{
            backgroundColor: 'rgba(12, 139, 252, 0.04)',
            border: '1px solid rgba(12, 139, 252, 0.12)',
            borderRadius: 2,
          }}
        >
          <Box display="flex" alignItems="center" gap={0.75}>
            <Typography variant="body2" fontWeight={500} color="text.primary">
              Enable auto-pay
            </Typography>
            <InfoOutlinedIcon sx={{ fontSize: 15, color: 'text.secondary', cursor: 'help' }} />
          </Box>
          <Switch
            checked={autoPay}
            onChange={(e) => setAutoPay(e.target.checked)}
            color="primary"
            size="small"
            inputProps={{ 'aria-label': 'Enable auto-pay' }}
          />
        </Box>
      )}

      {/* ── Proceed to Payment (desktop / explicit) ──────── */}
      {!hidePaymentButton && (
        <>
          <PrimaryButton
            fullWidth
            color="secondary"
            disabled={!proceedEnabled}
            onClick={onProceedToPayment}
            aria-label="Proceed to Payment"
            sx={{ mb: 1.5 }}
          >
            Proceed to Payment
          </PrimaryButton>

          {/* Stripe trust badge */}
          <Box display="flex" justifyContent="center" alignItems="center" gap={0.5}>
            <LockOutlinedIcon sx={{ fontSize: 13, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Secure checkout powered by Stripe
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}

OrderSummarySection.propTypes = {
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
  onPromoApply: PropTypes.func,
  onProceedToPayment: PropTypes.func,
  hidePaymentButton: PropTypes.bool,
  proceedEnabled: PropTypes.bool,
  /** When true, renders the auto-pay toggle above the payment button */
  showAutoPay: PropTypes.bool,
};

OrderSummarySection.defaultProps = {
  hidePaymentButton: false,
  proceedEnabled: false,
  showAutoPay: false,
};

export default OrderSummarySection;
