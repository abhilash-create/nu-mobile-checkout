import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';

/* ─── SIM option definitions ─────────────────────────────────────────────── */

const SIM_OPTIONS = [
  {
    value: 'esim',
    label: 'eSIM – Instant activation',
    sublabel: 'Ships faster to your email',
    recommended: true,
  },
  {
    value: 'physical',
    label: 'Physical SIM',
    sublabel: 'Delivered to your address (3–5 business days)',
    recommended: false,
  },
];

/**
 * SimTypeModal – MUI Dialog for choosing between eSIM and Physical SIM.
 *
 * UX
 * ──
 *  • Selected option gets a primary-blue border + tinted background.
 *  • RECOMMENDED chip on eSIM turns blue when that option is selected.
 *  • Syncs internal selection to `value` prop whenever the dialog opens.
 *  • "Confirm" calls onConfirm(selectedValue) and closes the dialog.
 *  • "Cancel" calls onClose() without changing the parent's selection.
 *
 * Design tokens
 * ─────────────
 *  selected border  primary.main  #0C8BFC
 *  selected bg      rgba(12, 139, 252, 0.04)
 *  RECOMMENDED chip primary-tinted when selected, grey otherwise
 */
function SimTypeModal({ open, value, onClose, onConfirm }) {
  const [selected, setSelected] = useState(value || 'esim');

  // Sync when the dialog reopens or when the parent value changes
  useEffect(() => {
    setSelected(value || 'esim');
  }, [value, open]);

  const handleConfirm = () => {
    onConfirm?.(selected);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
      aria-labelledby="sim-type-modal-title"
    >
      {/* ── Modal title ──────────────────────────────────────────── */}
      <DialogTitle
        id="sim-type-modal-title"
        sx={{ pr: 6, pb: 1 }}
        disableTypography
      >
        <Typography variant="subtitle1" fontWeight={700}>
          Choose your SIM type
        </Typography>
        <IconButton
          onClick={onClose}
          size="small"
          aria-label="Close"
          sx={{
            position: 'absolute',
            right: 12,
            top: 12,
            color: 'text.secondary',
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* ── SIM option radio list ────────────────────────────────── */}
      <DialogContent sx={{ pt: 0.5, pb: 1 }}>
        <RadioGroup
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          aria-label="SIM type selection"
        >
          {SIM_OPTIONS.map((opt) => {
            const isSelected = selected === opt.value;
            return (
              <Box
                key={opt.value}
                onClick={() => setSelected(opt.value)}
                sx={{
                  border: '1.5px solid',
                  borderColor: isSelected ? 'primary.main' : 'divider',
                  borderRadius: 2,
                  px: 1.5,
                  py: 1.25,
                  mb: 1.5,
                  cursor: 'pointer',
                  backgroundColor: isSelected
                    ? 'rgba(12, 139, 252, 0.04)'
                    : 'transparent',
                  transition: 'border-color 0.15s ease, background-color 0.15s ease',
                }}
              >
                <FormControlLabel
                  value={opt.value}
                  control={
                    <Radio
                      color="primary"
                      size="small"
                      sx={{ p: 0.75 }}
                    />
                  }
                  label={
                    <Box>
                      <Box
                        display="flex"
                        alignItems="center"
                        gap={1}
                        flexWrap="wrap"
                      >
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color="text.primary"
                        >
                          {opt.label}
                        </Typography>
                        {opt.recommended && (
                          <Chip
                            label="RECOMMENDED"
                            size="small"
                            sx={{
                              height: 18,
                              fontSize: '0.6rem',
                              fontWeight: 700,
                              letterSpacing: '0.05em',
                              backgroundColor: isSelected
                                ? 'rgba(12, 139, 252, 0.12)'
                                : 'rgba(0, 0, 0, 0.06)',
                              color: isSelected
                                ? 'primary.main'
                                : 'text.secondary',
                              borderRadius: '4px',
                            }}
                          />
                        )}
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {opt.sublabel}
                      </Typography>
                    </Box>
                  }
                  sx={{
                    m: 0,
                    width: '100%',
                    alignItems: 'flex-start',
                    '& .MuiFormControlLabel-label': { flex: 1, ml: 0.5 },
                  }}
                />
              </Box>
            );
          })}
        </RadioGroup>
      </DialogContent>

      {/* ── Actions ─────────────────────────────────────────────── */}
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <SecondaryButton onClick={onClose} fullWidth>
          Cancel
        </SecondaryButton>
        <PrimaryButton onClick={handleConfirm} fullWidth>
          Confirm
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );
}

SimTypeModal.propTypes = {
  open: PropTypes.bool.isRequired,
  /** Currently selected SIM type — synced into modal on open */
  value: PropTypes.oneOf(['esim', 'physical']),
  /** Called when the user dismisses without confirming */
  onClose: PropTypes.func,
  /** Called with the newly selected SIM type string */
  onConfirm: PropTypes.func,
};

SimTypeModal.defaultProps = {
  value: 'esim',
};

export default SimTypeModal;
