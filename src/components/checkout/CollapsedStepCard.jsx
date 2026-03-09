import PropTypes from 'prop-types';
import { Box, Typography, Link } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

/**
 * CollapsedStepCard – generic read-only summary for a completed checkout step.
 *
 * Used after Steps 1 and 2 are confirmed.  Shows a green border, check icon,
 * and "Completed" badge alongside the step's key detail (e.g. email or name).
 * An optional "Edit" link lets the user reopen the step for changes.
 *
 * UX rule: do NOT keep large editable forms visible for completed steps.
 * This component collapses any step into a compact, scannable summary row.
 *
 * Design tokens
 * ─────────────
 *  border      1.5px solid #4CAF50
 *  background  rgba(76, 175, 80, 0.04)
 *  borderRadius 12px (theme.shape.borderRadius × 1.5)
 *  badge color #4CAF50
 *  link color  primary.main #0C8BFC
 */
function CollapsedStepCard({ title, detail, onEdit, editLabel }) {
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
      aria-label={`${title} completed`}
    >
      {/* ── Main row ────────────────────────────────────────────────── */}
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box minWidth={0} flex={1} mr={1}>
          <Typography variant="body2" fontWeight={600} color="text.primary">
            {title}
          </Typography>
          {detail && (
            <Typography
              variant="body2"
              color="text.secondary"
              mt={0.25}
              sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
            >
              {detail}
            </Typography>
          )}
        </Box>

        {/* Completed badge */}
        <Box
          display="flex"
          alignItems="center"
          gap={0.75}
          flexShrink={0}
        >
          <CheckCircleIcon sx={{ color: '#4CAF50', fontSize: 18 }} />
          <Typography variant="caption" fontWeight={700} sx={{ color: '#4CAF50' }}>
            Completed
          </Typography>
        </Box>
      </Box>

      {/* ── Edit action ─────────────────────────────────────────────── */}
      {onEdit && (
        <Box mt={1.25}>
          <Link
            href="#"
            variant="caption"
            color="primary"
            underline="hover"
            fontWeight={500}
            onClick={(e) => {
              e.preventDefault();
              onEdit();
            }}
          >
            {editLabel}
          </Link>
        </Box>
      )}
    </Box>
  );
}

CollapsedStepCard.propTypes = {
  /** Step label – e.g. "Account Access" */
  title: PropTypes.string.isRequired,
  /** Key detail to show below the title – e.g. email or "John Doe" */
  detail: PropTypes.string,
  /** When provided, shows an edit link below the row */
  onEdit: PropTypes.func,
  /** Label for the edit link */
  editLabel: PropTypes.string,
};

CollapsedStepCard.defaultProps = {
  editLabel: 'Change',
};

export default CollapsedStepCard;
