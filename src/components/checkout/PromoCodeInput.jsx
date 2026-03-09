import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

import DSTextField from '../ui/DSTextField';
import PrimaryButton from '../ui/PrimaryButton';

/**
 * PromoCodeInput – inline promo-code entry field.
 *
 * Design system usage
 * ───────────────────
 *  DSTextField   Promo code input (inherits theme border/radius/font tokens)
 *  PrimaryButton "Apply" CTA — color="secondary" (#212121 active, #CCCCCC disabled)
 *
 * No hardcoded colours — disabled states handled by theme's MuiButton override.
 */
function PromoCodeInput({ onApply }) {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState('');

  const isActive = Boolean(code.trim()) && !applied;

  const handleApply = () => {
    if (!isActive) return;
    onApply?.(code.trim(), {
      onSuccess: () => { setApplied(true); setError(''); },
      onError: (msg) => { setError(msg || 'Invalid promo code. Please try again.'); },
    });
  };

  const handleChange = (e) => {
    setCode(e.target.value);
    setError('');
    if (applied) setApplied(false);
  };

  return (
    <Box>
      <Typography variant="body2" fontWeight={500} color="text.primary" mb={1}>
        Promo code
      </Typography>

      <Box display="flex" gap={1} alignItems="flex-start">
        <DSTextField
          fullWidth
          size="small"
          value={code}
          onChange={handleChange}
          onKeyDown={(e) => e.key === 'Enter' && handleApply()}
          placeholder="Enter a valid promo code"
          disabled={applied}
          error={Boolean(error)}
          helperText={error}
          inputProps={{ 'aria-label': 'Promo code' }}
          sx={{ '& .MuiOutlinedInput-root': { height: 44 } }}
        />

        <PrimaryButton
          color="secondary"
          disabled={!isActive}
          onClick={handleApply}
          aria-label="Apply promo code"
          sx={{
            height: 44,
            px: 2.5,
            minWidth: 76,
            flexShrink: 0,
            borderRadius: 2,
            fontSize: '0.875rem',
            fontWeight: 500,
          }}
        >
          {applied ? 'Applied' : 'Apply'}
        </PrimaryButton>
      </Box>
    </Box>
  );
}

PromoCodeInput.propTypes = {
  onApply: PropTypes.func,
};

export default PromoCodeInput;
