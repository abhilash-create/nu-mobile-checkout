import { useState } from 'react';
import { Box, Typography, Link, CircularProgress } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

import DSTextField from '../ui/DSTextField';
import PrimaryButton from '../ui/PrimaryButton';
import { checkIMEICompatibility } from '../../utils/checkIMEICompatibility';

/* ─── Internal state constants ───────────────────────────────────────────── */

const CS = {
  IDLE:         'IDLE',
  CHECKING:     'CHECKING',
  COMPATIBLE:   'COMPATIBLE',
  INCOMPATIBLE: 'INCOMPATIBLE',
};

const IMEI_RE = /^\d{15}$/;

/**
 * IMEICheckForm – IMEI device-compatibility validator.
 *
 * State machine
 * ─────────────
 *  IDLE        →  text input + "Check" button
 *  CHECKING    →  input disabled, spinner in button
 *  COMPATIBLE  →  success banner (input hidden)
 *  INCOMPATIBLE → error banner + "Check another device" link + input to retry
 *
 * Validation rules
 * ────────────────
 *  • Numeric characters only (non-digits stripped on input)
 *  • Exactly 15 digits required before the Check button is enabled
 *  • Helper text: "Dial *#06# to find your phone IMEI number."
 *
 * Design tokens
 * ─────────────
 *  Compatible banner   rgba(76,175,80,0.06) bg / rgba(76,175,80,0.25) border
 *  Incompatible banner rgba(244,67,54,0.05) bg / rgba(244,67,54,0.20) border
 *  Icon sizes          18px
 */
function IMEICheckForm() {
  const [imei,   setImei]   = useState('');
  const [status, setStatus] = useState(CS.IDLE);

  const isValidFormat  = IMEI_RE.test(imei.trim());
  const isChecking     = status === CS.CHECKING;
  const isCompatible   = status === CS.COMPATIBLE;
  const isIncompatible = status === CS.INCOMPATIBLE;

  /* ── Handlers ────────────────────────────────────────────────────── */

  const handleImeiChange = (e) => {
    // Strip non-numeric, cap at 15 chars
    const val = e.target.value.replace(/\D/g, '').slice(0, 15);
    setImei(val);
    // Reset result so user can re-check after editing
    if (status !== CS.IDLE) setStatus(CS.IDLE);
  };

  const handleCheck = async () => {
    if (!isValidFormat || isChecking) return;
    setStatus(CS.CHECKING);
    try {
      const { compatible } = await checkIMEICompatibility(imei.trim());
      setStatus(compatible ? CS.COMPATIBLE : CS.INCOMPATIBLE);
    } catch {
      setStatus(CS.IDLE);
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    setImei('');
    setStatus(CS.IDLE);
  };

  /* ── Render ──────────────────────────────────────────────────────── */

  return (
    <Box>

      {/* ── Input row (IDLE / CHECKING / INCOMPATIBLE) ────────────── */}
      {!isCompatible && (
        <Box display="flex" gap={1} alignItems="flex-start">
          <DSTextField
            fullWidth
            label="IMEI number"
            value={imei}
            onChange={handleImeiChange}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            disabled={isChecking}
            helperText="Dial *#06# to find your phone IMEI number."
            inputProps={{
              'aria-label': 'IMEI number',
              inputMode: 'numeric',
              maxLength: 15,
            }}
            sx={{ flex: 1 }}
          />
          <PrimaryButton
            onClick={handleCheck}
            disabled={!isValidFormat || isChecking}
            startIcon={
              isChecking
                ? <CircularProgress size={14} color="inherit" thickness={5} />
                : null
            }
            sx={{ mt: '3px', flexShrink: 0, minWidth: 84 }}
            aria-label="Check IMEI compatibility"
          >
            {isChecking ? '…' : 'Check'}
          </PrimaryButton>
        </Box>
      )}

      {/* ── Incompatible result ───────────────────────────────────── */}
      {isIncompatible && (
        <Box
          display="flex"
          alignItems="flex-start"
          gap={1}
          px={1.5}
          py={1.25}
          mt={1}
          sx={{
            backgroundColor: 'rgba(244, 67, 54, 0.05)',
            border: '1px solid rgba(244, 67, 54, 0.20)',
            borderRadius: 2,
          }}
          role="alert"
          aria-live="assertive"
        >
          <CancelIcon
            sx={{ color: '#F44336', fontSize: 18, flexShrink: 0, mt: 0.1 }}
          />
          <Box>
            <Typography variant="body2" fontWeight={500} color="text.primary">
              Your device is not compatible.
            </Typography>
            <Link
              href="#"
              variant="caption"
              color="primary"
              underline="hover"
              onClick={handleReset}
              aria-label="Check another device"
            >
              Check another device
            </Link>
          </Box>
        </Box>
      )}

      {/* ── Compatible result ─────────────────────────────────────── */}
      {isCompatible && (
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          px={1.5}
          py={1.25}
          sx={{
            backgroundColor: 'rgba(76, 175, 80, 0.06)',
            border: '1px solid rgba(76, 175, 80, 0.25)',
            borderRadius: 2,
          }}
          role="status"
          aria-live="polite"
        >
          <CheckCircleIcon
            sx={{ color: '#4CAF50', fontSize: 18, flexShrink: 0 }}
          />
          <Typography variant="body2" fontWeight={500} color="text.primary">
            Your device is compatible with our network.
          </Typography>
        </Box>
      )}

    </Box>
  );
}

export default IMEICheckForm;
