import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider, Link } from '@mui/material';

import DSCard from '../ui/DSCard';
import PrimaryButton from '../ui/PrimaryButton';
import OwnerFields from './OwnerFields';
import SimSelection from './SimSelection';
import DeviceCareToggle from './DeviceCareToggle';
import SimTypeModal from './SimTypeModal';
import IMEICheckForm from './IMEICheckForm';

/* ─── Prefill map for known returning users ───────────────────────────────── */
// Production: data comes from the auth / profile API after sign-in.

const PREFILL = {
  'john@example.com': { firstName: 'John', lastName: 'Doe' },
  'jane@example.com': { firstName: 'Jane', lastName: 'Smith' },
};

/**
 * AccountOwnerStep – Step 2 of the checkout flow.
 *
 * Sections (top → bottom)
 * ───────────────────────
 *  Header     Title + helper text
 *  Plan row   Selected plan name + "Change Plan" link
 *  Name       First name / Last name (pre-filled for returning users)
 *  SIM        Currently selected SIM + "Change" → opens SimTypeModal
 *  IMEI       "Check Compatibility" link → expands IMEICheckForm inline
 *  Device Care  Optional $12/mo add-on toggle
 *  Confirm CTA  Enabled when first name + last name are non-empty
 *
 * Improvements over AccountOwnerCard
 * ───────────────────────────────────
 *  • "Change" SIM link opens a proper MUI Dialog (SimTypeModal)
 *    with a RadioGroup instead of toggling inline
 *  • "Check Compatibility" link reveals IMEICheckForm with full
 *    IMEI input → API check → success / failure states
 *  • JS default parameters replace defaultProps (fixes React warning)
 */
function AccountOwnerStep({
  user,
  planName = 'Unlimited',
  onConfirmed,
  onChangePlan,
}) {
  const prefill =
    PREFILL[user?.email?.toLowerCase()] || { firstName: '', lastName: '' };

  /* ── Local state ─────────────────────────────────────────────────── */
  const [firstName,    setFirstName]    = useState(prefill.firstName);
  const [lastName,     setLastName]     = useState(prefill.lastName);
  const [simType,      setSimType]      = useState('esim');
  const [deviceCare,   setDeviceCare]   = useState(false);
  const [simModalOpen, setSimModalOpen] = useState(false);
  const [showImei,     setShowImei]     = useState(false);

  /* ── Derived ─────────────────────────────────────────────────────── */
  const isValid =
    firstName.trim().length > 0 && lastName.trim().length > 0;

  /* ── Handlers ────────────────────────────────────────────────────── */
  const handleConfirm = () => {
    if (!isValid) return;
    onConfirmed?.({
      firstName: firstName.trim(),
      lastName:  lastName.trim(),
      simType,
      deviceCare,
    });
  };

  const handleSimConfirm = (newType) => {
    setSimType(newType);
    setSimModalOpen(false);
  };

  /* ── Render ──────────────────────────────────────────────────────── */
  return (
    <DSCard>

      {/* ── Card header ──────────────────────────────────────────── */}
      <Typography variant="subtitle1" fontWeight={700} color="text.primary">
        Account Owner
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={0.5} mb={2.5}>
        This person manages billing and account details.
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {/* ── Plan row ─────────────────────────────────────────────── */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="body2" fontWeight={500} color="text.primary">
          {planName}
        </Typography>
        <Link
          href="#"
          variant="body2"
          color="primary"
          underline="hover"
          fontWeight={500}
          onClick={(e) => {
            e.preventDefault();
            onChangePlan?.();
          }}
          aria-label="Change plan"
        >
          Change Plan
        </Link>
      </Box>

      <Divider sx={{ mb: 2.5 }} />

      {/* ── Owner name fields ─────────────────────────────────────── */}
      <Box mb={2.5}>
        <OwnerFields
          firstName={firstName}
          lastName={lastName}
          onFirstNameChange={setFirstName}
          onLastNameChange={setLastName}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* ── SIM type row ─────────────────────────────────────────── */}
      <Box mb={1}>
        <SimSelection
          value={simType}
          onChangeRequest={() => setSimModalOpen(true)}
        />
      </Box>

      {/* ── Check compatibility link / inline IMEI form ───────────── */}
      <Box mb={2}>
        {!showImei ? (
          <Link
            href="#"
            variant="caption"
            color="primary"
            underline="hover"
            onClick={(e) => {
              e.preventDefault();
              setShowImei(true);
            }}
            aria-label="Check device compatibility"
          >
            Check Compatibility
          </Link>
        ) : (
          <IMEICheckForm />
        )}
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* ── Device Care toggle ────────────────────────────────────── */}
      <Box mb={3}>
        <DeviceCareToggle
          checked={deviceCare}
          onChange={setDeviceCare}
        />
      </Box>

      {/* ── Confirm Account Owner CTA ─────────────────────────────── */}
      <PrimaryButton
        fullWidth
        disabled={!isValid}
        onClick={handleConfirm}
        aria-label="Confirm Account Owner"
      >
        Confirm Account Owner
      </PrimaryButton>

      {/* ── SIM Type Modal (portal-rendered, outside card flow) ───── */}
      <SimTypeModal
        open={simModalOpen}
        value={simType}
        onClose={() => setSimModalOpen(false)}
        onConfirm={handleSimConfirm}
      />

    </DSCard>
  );
}

AccountOwnerStep.propTypes = {
  /** Authenticated user object — { email } — used for prefill lookup */
  user: PropTypes.shape({ email: PropTypes.string }),
  /** Display name of the selected plan */
  planName: PropTypes.string,
  /** Called with { firstName, lastName, simType, deviceCare } on confirm */
  onConfirmed: PropTypes.func,
  /** Called when the user taps "Change Plan" */
  onChangePlan: PropTypes.func,
};

export default AccountOwnerStep;
