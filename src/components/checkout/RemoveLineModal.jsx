import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from '@mui/material';

import SecondaryButton from '../ui/SecondaryButton';

/**
 * RemoveLineModal – confirmation dialog before removing an additional line.
 *
 * Behaviour
 * ─────────
 *  • Title: "Remove Line {n}?" — uses the line number from the `line` prop.
 *  • Body: "This will update your monthly total."
 *  • Two actions: Cancel (secondary) and Remove (destructive red contained).
 *  • Focus is trapped; dialog closes on ESC.
 *
 * Design note
 * ───────────
 *  The Remove button intentionally uses MUI's error color (`color="error"`)
 *  with a pill border-radius, matching the design system's CTA shape without
 *  re-using PrimaryButton (which is always brand blue).
 */
function RemoveLineModal({ open, line, onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
      aria-labelledby="remove-line-modal-title"
    >
      {/* ── Title ─────────────────────────────────────────────────── */}
      <DialogTitle
        id="remove-line-modal-title"
        sx={{ pb: 1 }}
        disableTypography
      >
        <Typography variant="subtitle1" fontWeight={700}>
          Remove Line {line?.lineNumber}?
        </Typography>
      </DialogTitle>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <DialogContent sx={{ pt: 0, pb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          This will remove{' '}
          <strong>{line?.plan?.name}</strong>
          {line?.lineNumber ? ` (Line ${line.lineNumber})` : ''} from your
          order and update your monthly total.
        </Typography>
      </DialogContent>

      {/* ── Actions ───────────────────────────────────────────────── */}
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <SecondaryButton onClick={onClose} fullWidth>
          Cancel
        </SecondaryButton>
        <Button
          variant="contained"
          color="error"
          fullWidth
          onClick={onConfirm}
          disableElevation
          sx={{
            borderRadius: 100,
            fontWeight: 600,
            fontSize: '1rem',
            textTransform: 'none',
            py: '10px',
          }}
          aria-label={`Confirm remove line ${line?.lineNumber}`}
        >
          Remove
        </Button>
      </DialogActions>
    </Dialog>
  );
}

RemoveLineModal.propTypes = {
  open: PropTypes.bool.isRequired,
  /** The line object being removed – used for the title and description */
  line: PropTypes.shape({
    lineNumber: PropTypes.number,
    plan: PropTypes.shape({
      name: PropTypes.string,
    }),
  }),
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default RemoveLineModal;
