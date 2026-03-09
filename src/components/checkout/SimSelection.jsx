import PropTypes from 'prop-types';
import { Box, Typography, Radio, Link, Chip } from '@mui/material';

/**
 * SimSelection – displays the selected SIM type with a "Change" link.
 *
 * Defaults to eSIM (instant activation) as the recommended option.
 * The "Change" link calls `onChangeRequest` so a parent can open a
 * modal or expand additional SIM options.
 *
 * Design tokens
 * ─────────────
 *  Radio active color  primary.main  #0C8BFC
 *  RECOMMENDED badge   grey chip, caption text
 */

const SIM_OPTIONS = {
  esim: {
    label: 'eSIM – Instant activation',
    sublabel: 'Ships faster to your email',
    recommended: true,
  },
  physical: {
    label: 'Physical SIM card',
    sublabel: 'Delivered by mail (3–5 business days)',
    recommended: false,
  },
};

function SimSelection({ value, onChangeRequest }) {
  const selected = SIM_OPTIONS[value] || SIM_OPTIONS.esim;

  return (
    <Box display="flex" alignItems="flex-start" gap={0.5}>
      {/* Radio indicator — always checked (shows selected state) */}
      <Radio
        checked
        size="small"
        color="primary"
        inputProps={{ 'aria-label': selected.label }}
        sx={{ mt: -0.5, flexShrink: 0 }}
        readOnly
      />

      {/* Label + badge + sublabel */}
      <Box flex={1} minWidth={0}>
        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
          <Typography variant="body2" fontWeight={500} color="text.primary">
            {selected.label}
          </Typography>
          {selected.recommended && (
            <Chip
              label="RECOMMENDED"
              size="small"
              sx={{
                height: 18,
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                backgroundColor: 'rgba(0,0,0,0.06)',
                color: 'text.secondary',
                borderRadius: '4px',
              }}
            />
          )}
        </Box>
        <Typography variant="caption" color="text.secondary">
          {selected.sublabel}
        </Typography>
      </Box>

      {/* Change link */}
      <Link
        href="#"
        variant="body2"
        color="primary"
        underline="hover"
        fontWeight={500}
        sx={{ flexShrink: 0, mt: 0.25 }}
        onClick={(e) => { e.preventDefault(); onChangeRequest?.(); }}
        aria-label="Change SIM type"
      >
        Change
      </Link>
    </Box>
  );
}

SimSelection.propTypes = {
  value: PropTypes.oneOf(['esim', 'physical']),
  onChangeRequest: PropTypes.func,
};

SimSelection.defaultProps = {
  value: 'esim',
};

export default SimSelection;
