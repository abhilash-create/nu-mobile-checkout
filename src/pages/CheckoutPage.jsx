import { useState, useMemo } from 'react';
import { Box } from '@mui/material';

import CheckoutPageLayout  from '../components/checkout/CheckoutPageLayout';
import DSCard              from '../components/ui/DSCard';
import AccountAccessCard   from '../components/checkout/AccountAccessCard';
import AccountOwnerStep    from '../components/checkout/AccountOwnerStep';
import AdditionalLinesStep from '../components/checkout/AdditionalLinesStep';
import CollapsedStepCard   from '../components/checkout/CollapsedStepCard';
import OrderSummarySection from '../components/checkout/OrderSummarySection';
import StickyPaymentBar    from '../components/checkout/StickyPaymentBar';
import { computeOrderData } from '../utils/plans';

/* ─── CheckoutPage ────────────────────────────────────────────────────────── */

/**
 * CheckoutPage – single-page 4-step checkout container.
 *
 * Step 1 — Account Access  (AccountAccessCard → CollapsedStepCard)
 * Step 2 — Account Owner   (AccountOwnerStep  → CollapsedStepCard)
 * Step 3 — Additional Lines (AdditionalLinesStep — always visible after steps 1+2)
 * Step 4 — Payment          (gated; enabled once steps 1+2 confirmed)
 *
 * UX rule: completed steps MUST collapse to compact summary cards.
 *
 * Order data is computed dynamically from ownerData + lines so the right-column
 * OrderSummarySection and footer StickyPaymentBar always reflect the live cart.
 */
const CheckoutPage = ({ onAuthComplete }) => {

  /* ── Step completion flags ────────────────────────────────────────────── */
  const [accountDone, setAccountDone] = useState(false);
  const [ownerDone,   setOwnerDone]   = useState(false);

  /* ── Step data ────────────────────────────────────────────────────────── */
  const [authUser,  setAuthUser]  = useState(null); // { email }
  const [ownerData, setOwnerData] = useState({
    firstName:  '',
    lastName:   '',
    simType:    'esim',
    deviceCare: false,
  });

  /* ── Additional lines ─────────────────────────────────────────────────── */
  const [lines,       setLines]       = useState([]);
  const [lineCounter, setLineCounter] = useState(2); // Line 1 = account owner

  /* ── Derived ──────────────────────────────────────────────────────────── */

  // "Proceed to Payment" is unlocked only when both steps 1 and 2 are confirmed
  const proceedEnabled = accountDone && ownerDone;

  // Dynamic order data recomputed whenever ownerData or lines change
  const orderData = useMemo(
    () => computeOrderData(ownerData, lines),
    [ownerData, lines],
  );

  /* ── Step 1 handlers ──────────────────────────────────────────────────── */

  const completeAccount = (email) => {
    const resolved = email || '';
    setAuthUser({ email: resolved });
    setAccountDone(true);
    onAuthComplete?.({ email: resolved });
  };

  const handleSignIn       = (email) => completeAccount(email);
  const handleContinue     = (email) => completeAccount(email);
  const handleAppleSignIn  = ()      => completeAccount('');
  const handleGoogleSignIn = ()      => completeAccount('');

  /** Resets ALL steps so the user can change their email */
  const handleChangeAccount = () => {
    setAccountDone(false);
    setOwnerDone(false);
    setAuthUser(null);
    setOwnerData({ firstName: '', lastName: '', simType: 'esim', deviceCare: false });
    setLines([]);
    setLineCounter(2);
  };

  /* ── Step 2 handlers ──────────────────────────────────────────────────── */

  /** Called by AccountOwnerStep when the user clicks Confirm */
  const handleOwnerConfirmed = (data) => {
    setOwnerData({
      firstName:  data?.firstName  ?? ownerData.firstName,
      lastName:   data?.lastName   ?? ownerData.lastName,
      simType:    data?.simType    ?? ownerData.simType,
      deviceCare: data?.deviceCare ?? ownerData.deviceCare,
    });
    setOwnerDone(true);
  };

  /** Re-expand Step 2 without clearing Step 1 */
  const handleEditOwner = () => {
    setOwnerDone(false);
  };

  /* ── Step 3 handlers ──────────────────────────────────────────────────── */

  /** Called when the user picks a plan inside PlanSelectionModal */
  const handleAddLine = (plan) => {
    const newLine = {
      id:         `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      lineNumber: lineCounter,
      plan,
      firstName:  '',
      lastName:   '',
      simType:    'esim',
      deviceCare: false,
      expanded:   true,
    };
    setLines((prev) => [...prev, newLine]);
    setLineCounter((n) => n + 1);
  };

  /** Partial update merged into the matching line */
  const handleUpdateLine = (id, updates) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    );
  };

  /** Remove a line by id; re-number remaining lines sequentially from 2 */
  const handleRemoveLine = (id) => {
    setLines((prev) => {
      const filtered = prev.filter((l) => l.id !== id);
      // Re-number so displayed numbers stay contiguous
      return filtered.map((l, idx) => ({ ...l, lineNumber: idx + 2 }));
    });
    // Keep lineCounter incrementing so IDs stay unique even after removals
  };

  /* ── Order summary handlers ───────────────────────────────────────────── */

  const handlePromoApply = (code, { onSuccess, onError }) => {
    if (code.toUpperCase() === 'SAVE10') {
      onSuccess();
    } else {
      onError('Promo code not recognised. Please try again.');
    }
  };

  const handleProceedToPayment = () => {
    // Step 4: wire up router navigation or open payment step here
    console.log('Proceeding to payment step');
  };

  /* ── Collapsed-step labels ────────────────────────────────────────────── */

  const step1Detail = authUser?.email || 'Social account';

  const step2Detail = [ownerData.firstName, ownerData.lastName]
    .filter(Boolean)
    .join(' ') || 'Account owner';

  /* ── Render ───────────────────────────────────────────────────────────── */

  return (
    <CheckoutPageLayout

      /* ── Left column ──────────────────────────────────────────────────── */
      leftContent={
        <Box display="flex" flexDirection="column" gap={2.5}>

          {/* ── Step 1: Account Access ──────────────────────────────────── */}
          {!accountDone ? (
            <AccountAccessCard
              onSignIn={handleSignIn}
              onContinue={handleContinue}
              onAppleSignIn={handleAppleSignIn}
              onGoogleSignIn={handleGoogleSignIn}
            />
          ) : (
            <CollapsedStepCard
              title="Account Access"
              detail={step1Detail}
              onEdit={handleChangeAccount}
              editLabel="Change account"
            />
          )}

          {/* ── Step 2: Account Owner (unlocked after Step 1) ───────────── */}
          {accountDone && !ownerDone && (
            <AccountOwnerStep
              user={authUser}
              planName="Unlimited"
              onConfirmed={handleOwnerConfirmed}
            />
          )}

          {accountDone && ownerDone && (
            <CollapsedStepCard
              title="Account Owner"
              detail={step2Detail}
              onEdit={handleEditOwner}
              editLabel="Edit details"
            />
          )}

          {/* ── Step 3: Additional Lines (always visible after steps 1+2) ─ */}
          {accountDone && ownerDone && (
            <AdditionalLinesStep
              lines={lines}
              onAddLine={handleAddLine}
              onUpdateLine={handleUpdateLine}
              onRemoveLine={handleRemoveLine}
            />
          )}

        </Box>
      }

      /* ── Right column: Order Summary (md+) ───────────────────────────── */
      rightContent={
        <DSCard contentSx={{ p: 3 }}>
          <OrderSummarySection
            orderData={orderData}
            onPromoApply={handlePromoApply}
            onProceedToPayment={handleProceedToPayment}
            proceedEnabled={proceedEnabled}
            showAutoPay
          />
        </DSCard>
      }

      /* ── Mobile: sticky bar + bottom-sheet drawer ─────────────────────── */
      footer={
        <StickyPaymentBar
          totalDueToday={orderData.totalDueToday}
          orderData={orderData}
          onPromoApply={handlePromoApply}
          onProceedToPayment={handleProceedToPayment}
          proceedEnabled={proceedEnabled}
          isComplete={proceedEnabled}
        />
      }
    />
  );
};

export default CheckoutPage;
