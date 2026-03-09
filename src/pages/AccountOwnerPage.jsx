import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';

import CheckoutPageLayout from '../components/checkout/CheckoutPageLayout';
import AccountInfoCard from '../components/checkout/AccountInfoCard';
import AccountOwnerCard from '../components/checkout/AccountOwnerCard';
import OrderSummarySection from '../components/checkout/OrderSummarySection';
import StickyPaymentBar from '../components/checkout/StickyPaymentBar';
import DSCard from '../components/ui/DSCard';

/* ─── Mock order data ────────────────────────────────────────────────────── */

const ORDER_DATA = {
  planCharges: {
    total: 73.70,
    lineItems: [
      { label: 'Unlimited Plus Plan', amount: '$65.00' },
      { label: 'International Calling Add-on', amount: '$8.70' },
    ],
  },
  deviceCharges: {
    total: 1041.00,
    lineItems: [
      { label: 'iPhone 15 Pro 256GB', amount: '$999.00' },
      { label: 'Device Protection Plan', amount: '$42.00' },
    ],
  },
  taxesAndFees: {
    total: 10.00,
    lineItems: [
      { label: 'Activation fee', amount: '$10.00' },
    ],
  },
  totalDueToday: 1051.00,
};

/* ─── AccountOwnerPage ───────────────────────────────────────────────────── */

/**
 * AccountOwnerPage – the second checkout step, shown after authentication.
 *
 * Responsive layout (shared by all checkout screens via CheckoutPageLayout)
 * ────────────────────────────────────────────────────────────────────────
 *  Desktop (md+):  Left = Account info + Account Owner form
 *                  Right = Order summary with auto-pay toggle
 *  Mobile (xs/sm): Stacked; sticky bar + bottom sheet for order summary
 *
 * "Proceed to Payment" is gated until the user confirms the Account Owner.
 *
 * @param {object}   user          - { email, name? } from the auth step
 * @param {Function} onProceedToPayment - Navigation callback
 */
function AccountOwnerPage({ user, onProceedToPayment }) {
  const [ownerConfirmed, setOwnerConfirmed] = useState(false);

  const handleOwnerConfirmed = ({ firstName, lastName }) => {
    console.log('Account owner confirmed:', firstName, lastName);
    setOwnerConfirmed(true);
  };

  const handlePromoApply = (code, { onSuccess, onError }) => {
    if (code.toUpperCase() === 'SAVE10') {
      onSuccess();
    } else {
      onError('Promo code not recognised. Please try again.');
    }
  };

  const handleProceedToPayment = () => {
    console.log('Proceeding to payment');
    onProceedToPayment?.();
  };

  return (
    <CheckoutPageLayout
      /* ── Left column ────────────────────────────────────────────────── */
      leftContent={
        <Box display="flex" flexDirection="column" gap={2.5}>
          {/* Success card: shows verified email */}
          <AccountInfoCard email={user?.email || ''} />

          {/* Main owner setup form */}
          <AccountOwnerCard
            user={user}
            planName="Unlimited"
            onConfirmed={handleOwnerConfirmed}
            onChangePlan={() => console.log('Change plan')}
          />
        </Box>
      }

      /* ── Right column: order summary (desktop only) ───────────────── */
      rightContent={
        <DSCard contentSx={{ p: 3 }}>
          <OrderSummarySection
            orderData={ORDER_DATA}
            onPromoApply={handlePromoApply}
            onProceedToPayment={handleProceedToPayment}
            proceedEnabled={ownerConfirmed}
            showAutoPay
          />
        </DSCard>
      }

      /* ── Sticky bar + bottom sheet (mobile only) ──────────────────── */
      footer={
        <StickyPaymentBar
          totalDueToday={ORDER_DATA.totalDueToday}
          orderData={ORDER_DATA}
          onPromoApply={handlePromoApply}
          onProceedToPayment={handleProceedToPayment}
          proceedEnabled={ownerConfirmed}
          isComplete={ownerConfirmed}
        />
      }
    />
  );
}

AccountOwnerPage.propTypes = {
  user: PropTypes.shape({ email: PropTypes.string, name: PropTypes.string }),
  onProceedToPayment: PropTypes.func,
};

export default AccountOwnerPage;
