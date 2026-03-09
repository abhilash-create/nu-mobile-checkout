import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  IconButton,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import StarIcon from '@mui/icons-material/Star';

import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';
import { PLANS } from '../../utils/plans';

/**
 * PlanSelectionModal – dialog for choosing a plan when adding a new line.
 *
 * Behaviour
 * ─────────
 *  • Displays 3 plan cards: Basic ($30), Unlimited ($50), Premium ($70).
 *  • Clicking a card selects it (highlighted border + blue tint).
 *  • "Most Popular" badge shown on the Unlimited plan.
 *  • "Add Line" button is enabled as soon as a plan is selected.
 *  • On confirm, calls onSelectPlan(plan) and the caller closes the modal.
 *
 * Accessibility
 * ─────────────
 *  • Focus trapped inside the dialog (MUI default).
 *  • Closes on ESC.
 *  • Each plan card has role="radio" for keyboard navigation.
 */
function PlanSelectionModal({ open, onClose, onSelectPlan }) {
  const [selectedId, setSelectedId] = useState(null);

  const selectedPlan = PLANS.find((p) => p.id === selectedId);

  const handleConfirm = () => {
    if (!selectedPlan) return;
    onSelectPlan(selectedPlan);
    setSelectedId(null);   // reset for next open
  };

  const handleClose = () => {
    setSelectedId(null);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
      aria-labelledby="plan-modal-title"
    >
      {/* ── Title ─────────────────────────────────────────────────── */}
      <DialogTitle id="plan-modal-title" sx={{ pr: 6, pb: 0.5 }} disableTypography>
        <Typography variant="subtitle1" fontWeight={700}>
          Add a new line
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.25}>
          Choose a plan for this line
        </Typography>
        <IconButton
          onClick={handleClose}
          size="small"
          aria-label="Close plan selection"
          sx={{ position: 'absolute', right: 12, top: 12, color: 'text.secondary' }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      {/* ── Plan cards ────────────────────────────────────────────── */}
      <DialogContent sx={{ pt: 2, pb: 1 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', sm: 'repeat(3, 1fr)' }}
          gap={1.5}
          role="radiogroup"
          aria-label="Plan options"
        >
          {PLANS.map((plan) => {
            const isSelected = selectedId === plan.id;
            return (
              <Box
                key={plan.id}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => setSelectedId(plan.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(plan.id);
                  }
                }}
                sx={{
                  position: 'relative',
                  border: '1.5px solid',
                  borderColor: isSelected ? 'primary.main' : 'divider',
                  borderRadius: 2,
                  p: 2,
                  cursor: 'pointer',
                  backgroundColor: isSelected
                    ? 'rgba(12, 139, 252, 0.04)'
                    : 'background.paper',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(12, 139, 252, 0.03)',
                  },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 2,
                  },
                }}
              >
                {/* Selected check */}
                {isSelected && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 8,
                      right: 8,
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      backgroundColor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckIcon sx={{ fontSize: 12, color: '#fff' }} />
                  </Box>
                )}

                {/* Popular badge */}
                {plan.popular && (
                  <Chip
                    icon={<StarIcon sx={{ fontSize: '0.7rem !important' }} />}
                    label="Most Popular"
                    size="small"
                    sx={{
                      mb: 1,
                      height: 20,
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      backgroundColor: isSelected
                        ? 'rgba(12, 139, 252, 0.15)'
                        : 'rgba(0,0,0,0.06)',
                      color: isSelected ? 'primary.main' : 'text.secondary',
                      '& .MuiChip-icon': { color: 'inherit' },
                    }}
                  />
                )}

                {/* Plan name */}
                <Typography variant="body2" fontWeight={700} color="text.primary" mb={0.25}>
                  {plan.name}
                </Typography>

                {/* Price */}
                <Box display="flex" alignItems="baseline" gap={0.25} mb={1.5}>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    color={isSelected ? 'primary.main' : 'text.primary'}
                    lineHeight={1}
                  >
                    ${plan.price}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    /mo
                  </Typography>
                </Box>

                {/* Features */}
                <Box display="flex" flexDirection="column" gap={0.5}>
                  {plan.features.map((feature) => (
                    <Box
                      key={feature}
                      display="flex"
                      alignItems="center"
                      gap={0.75}
                    >
                      <CheckIcon
                        sx={{
                          fontSize: 13,
                          flexShrink: 0,
                          color: isSelected ? 'primary.main' : '#4CAF50',
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            );
          })}
        </Box>
      </DialogContent>

      {/* ── Actions ───────────────────────────────────────────────── */}
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <SecondaryButton onClick={handleClose} fullWidth>
          Cancel
        </SecondaryButton>
        <PrimaryButton
          onClick={handleConfirm}
          disabled={!selectedPlan}
          fullWidth
        >
          {selectedPlan ? `Add ${selectedPlan.name}` : 'Select a plan'}
        </PrimaryButton>
      </DialogActions>
    </Dialog>
  );
}

PlanSelectionModal.propTypes = {
  open: PropTypes.bool.isRequired,
  /** Called when the user closes without selecting */
  onClose: PropTypes.func.isRequired,
  /** Called with the selected plan object */
  onSelectPlan: PropTypes.func.isRequired,
};

export default PlanSelectionModal;
