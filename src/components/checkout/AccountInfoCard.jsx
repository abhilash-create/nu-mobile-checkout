import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * AccountInfoCard – read-only success card shown after authentication.
 *
 * Displays the verified email with a green check icon and a subtle
 * green border to signal the "step complete" state.
 *
 * Design tokens
 * ─────────────
 *  border        1.5px solid #4CAF50   (success green)
 *  background    rgba(76,175,80,0.05)  (very light green tint)
 *  borderRadius  12px                  (shape.borderRadius * 1.5)
 */
function AccountInfoCard({ email }) {
  return (
    <Box
      sx={{
        border: '1.5px solid #4CAF50',
        borderRadius: 3,
        backgroundColor: 'rgba(76, 175, 80, 0.05)',
        px: 2.5,
        py: 2,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}
      role="status"
      aria-label="Account information verified"
    >
      <Box>
        <Typography variant="body2" fontWeight={600} color="text.primary">
          Account information
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          {email}
        </Typography>
      </Box>
      <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 22, mt: 0.25, flexShrink: 0 }} />
    </Box>
  );
}

AccountInfoCard.propTypes = {
  email: PropTypes.string.isRequired,
};

export default AccountInfoCard;
