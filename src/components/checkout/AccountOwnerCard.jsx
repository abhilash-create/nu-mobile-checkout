import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider, Link } from '@mui/material';

import DSCard from '../ui/DSCard';
import PrimaryButton from '../ui/PrimaryButton';
import OwnerFields from './OwnerFields';
import SimSelection from './SimSelection';
import DeviceCareToggle from './DeviceCareToggle';

/**
 * Prefill map for known (returning) users.
 * In production this data would come from the auth API.
 */
const PREFILL = {
  'john@example.com':  { firstName: 'John', lastName: 'Doe' },
  'jane@example.com':  { firstName: 'Jane', lastName: 'Smith' },
};

/**
 * AccountOwnerCard – account-owner setup form.
 *
 * Sections (top → bottom)
 * ───────────────────────
 *  1. Card header: title + helper text
 *  2. Plan row: selected plan name + "Change Plan" link
 *  3. Divider
 *  4. OwnerFields: First name / Last name (pre-filled for returning users)
 *  5. SimSelection: eSIM recommended, "Change" link
 *  6. DeviceCareToggle: optional $12/mo. add-on
 *  7. "Confirm Account Owner" CTA (enabled when first + last name filled)
 *
 * @param {object}   user          - { email } from auth step
 * @param {string}   planName      - Current plan name to display
 * @param {Function} onConfirmed   - Called with { firstName, lastName, simType, deviceCare }
 * @param {Function} onChangePlan  - Called when "Change Plan" is tapped
 */
function AccountOwnerCard({
  user,
  planName,
  onConfirmed,
  onChangePlan,
}) {
  const prefill   = PREFILL[user?.email?.toLowerCase()] || { firstName: '', lastName: '' };

  const [firstName,  setFirstName]  = useState(prefill.firstName);
  const [lastName,   setLastName]   = useState(prefill.lastName);
  const [simType,    setSimType]    = useState('esim');
  const [deviceCare, setDeviceCare] = useState(false);

  const isValid = firstName.trim().length > 0 && lastName.trim().length > 0;

  const handleConfirm = () => {
    if (!isValid) return;
    onConfirmed?.({ firstName: firstName.trim(), lastName: lastName.trim(), simType, deviceCare });
  };

  return (
    <DSCard>
      {/* ── Card header ──────────────────────────────────── */}
      <Typography variant="subtitle1" fontWeight={700} color="text.primary">
        Account Owner
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={0.5} mb={2.5}>
        This person manages billing and account details.
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {/* ── Plan row ─────────────────────────────────────── */}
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
          onClick={(e) => { e.preventDefault(); onChangePlan?.(); }}
          aria-label="Change plan"
        >
          Change Plan
        </Link>
      </Box>

      <Divider sx={{ mb: 2.5 }} />

      {/* ── Owner name fields ─────────────────────────────── */}
      <Box mb={2.5}>
        <OwnerFields
          firstName={firstName}
          lastName={lastName}
          onFirstNameChange={setFirstName}
          onLastNameChange={setLastName}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* ── SIM selection ────────────────────────────────── */}
      <Box mb={2}>
        <SimSelection
          value={simType}
          onChangeRequest={() => setSimType(simType === 'esim' ? 'physical' : 'esim')}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* ── Device Care toggle ───────────────────────────── */}
      <Box mb={3}>
        <DeviceCareToggle
          checked={deviceCare}
          onChange={setDeviceCare}
        />
      </Box>

      {/* ── Confirm CTA ──────────────────────────────────── */}
      <PrimaryButton
        fullWidth
        disabled={!isValid}
        onClick={handleConfirm}
        aria-label="Confirm Account Owner"
      >
        Confirm Account Owner
      </PrimaryButton>
    </DSCard>
  );
}

AccountOwnerCard.propTypes = {
  user: PropTypes.shape({ email: PropTypes.string }),
  planName: PropTypes.string,
  onConfirmed: PropTypes.func,
  onChangePlan: PropTypes.func,
};

AccountOwnerCard.defaultProps = {
  planName: 'Unlimited',
};

export default AccountOwnerCard;
