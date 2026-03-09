import PropTypes from 'prop-types';
import { Box, Typography, Link } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * CompletedStepCard – read-only completion indicator for checkout Step 1.
 *
 * Shown in place of AccountAccessCard once the user has authenticated.
 * Green border + tinted background visually signals the step is done.
 * "Change account" link lets the user go back and re-enter their email.
 *
 * Design tokens
 * ─────────────
 *  border      1.5px solid #4CAF50
 *  background  rgba(76, 175, 80, 0.04)
 *  borderRadius 12px (borderRadius × 1.5)
 *  icon color  #4CAF50  (success green)
 *  link color  primary.main (#0C8BFC)
 */
function CompletedStepCard({ email, onChangeAccount }) {
  return (
    <Box
      sx={{
        border: '1.5px solid #4CAF50',
        borderRadius: 3,
        backgroundColor: 'rgba(76, 175, 80, 0.04)',
        px: 2.5,
        py: 2,
      }}
      role="status"
      aria-label="Account information verified"
    >
      {/* ── Top row: label + email on left; badge on right ────────── */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" fontWeight={600} color="text.primary">
            Account information
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.25}>
            {email || 'Social account'}
          </Typography>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          gap={0.75}
          ml={1}
          flexShrink={0}
        >
          <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 18 }} />
          <Typography
            variant="caption"
            fontWeight={700}
            sx={{ color: '#4CAF50' }}
          >
            Completed
          </Typography>
        </Box>
      </Box>

      {/* ── Change account action ──────────────────────────────────── */}
      <Box mt={1.25}>
        <Link
          href="#"
          variant="caption"
          color="primary"
          underline="hover"
          fontWeight={500}
          onClick={(e) => {
            e.preventDefault();
            onChangeAccount?.();
          }}
          aria-label="Change account"
        >
          Change account
        </Link>
      </Box>
    </Box>
  );
}

CompletedStepCard.propTypes = {
  /** Verified email address to display */
  email: PropTypes.string,
  /** Called when the user clicks "Change account" */
  onChangeAccount: PropTypes.func,
};

CompletedStepCard.defaultProps = {
  email: '',
};

export default CompletedStepCard;
