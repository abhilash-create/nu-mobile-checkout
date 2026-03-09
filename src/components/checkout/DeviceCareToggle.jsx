import PropTypes from 'prop-types';
import { Box, Typography, Switch } from '@mui/material';

/**
 * DeviceCareToggle – optional Device Care add-on toggle.
 *
 * Renders a highlighted container row with the add-on name, monthly price,
 * description, and a MUI Switch.  The blue tinted background signals it is
 * an actionable selection rather than static content.
 *
 * Design tokens
 * ─────────────
 *  background   rgba(12,139,252,0.05)   subtle primary tint
 *  border       1px solid rgba(12,139,252,0.15)
 *  borderRadius 8px  (shape.borderRadius)
 *  Switch color primary.main #0C8BFC
 */
function DeviceCareToggle({ checked, onChange }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 1.5,
        px: 2,
        py: 1.5,
        backgroundColor: 'rgba(12, 139, 252, 0.05)',
        border: '1px solid rgba(12, 139, 252, 0.15)',
        borderRadius: 2,
      }}
    >
      <Box>
        <Typography variant="body2" fontWeight={600} color="text.primary">
          Add Device Care —{' '}
          <Typography component="span" variant="body2" fontWeight={700} color="text.primary">
            $12.00/mo.
          </Typography>
        </Typography>
        <Typography variant="caption" color="text.secondary" mt={0.25} display="block">
          Optional protection for loss, theft, and damage.
        </Typography>
      </Box>

      <Switch
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        color="primary"
        size="small"
        inputProps={{ 'aria-label': 'Add Device Care' }}
        sx={{ flexShrink: 0, mt: -0.5 }}
      />
    </Box>
  );
}

DeviceCareToggle.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func,
};

export default DeviceCareToggle;
