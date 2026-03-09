import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import DSCard from '../ui/DSCard';
import PrimaryButton from '../ui/PrimaryButton';
import LineCard from './LineCard';
import PlanSelectionModal from './PlanSelectionModal';
import RemoveLineModal from './RemoveLineModal';

const MAX_LINES = 6;

/**
 * AdditionalLinesStep – Step 3 of the checkout flow.
 *
 * Behaviour
 * ─────────
 *  • Shows "+ Add line" button. Disabled when MAX_LINES (6) reached.
 *  • Clicking "+ Add line" opens PlanSelectionModal.
 *  • Selecting a plan calls onAddLine(plan), then:
 *      – Parent creates the new line
 *      – This component scrolls to the newly rendered LineCard
 *  • Each LineCard can be expanded/collapsed.
 *  • Remove link in each LineCard opens RemoveLineModal (confirms before
 *    calling onRemoveLine).
 *
 * Scroll behaviour
 * ────────────────
 *  useEffect watches lines.length.  When a new line appears it smoothly
 *  scrolls the last card into view.  lines.expanded === true signals
 *  a freshly-added card.
 */
function AdditionalLinesStep({ lines, onAddLine, onUpdateLine, onRemoveLine }) {
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [removeLineId,  setRemoveLineId]  = useState(null);

  const atLimit        = lines.length >= MAX_LINES;
  const removingLine   = lines.find((l) => l.id === removeLineId) || null;

  /* ── Scroll to newest line when lines array grows ───────────────── */
  const prevLengthRef = useRef(lines.length);
  useEffect(() => {
    if (lines.length > prevLengthRef.current) {
      const newest = lines[lines.length - 1];
      if (newest) {
        // Double rAF ensures the DOM has been painted before scrolling
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            document
              .getElementById(`line-card-${newest.id}`)
              ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          })
        );
      }
    }
    prevLengthRef.current = lines.length;
  }, [lines.length]);   // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Handlers ───────────────────────────────────────────────────── */
  const handlePlanSelected = (plan) => {
    onAddLine(plan);
    setPlanModalOpen(false);
  };

  const handleRequestRemove = (id) => {
    setRemoveLineId(id);
  };

  const handleConfirmRemove = () => {
    if (removeLineId) {
      onRemoveLine(removeLineId);
      setRemoveLineId(null);
    }
  };

  /* ── Render ─────────────────────────────────────────────────────── */
  return (
    <>
      <DSCard>
        {/* ── Section header ────────────────────────────────────── */}
        <Typography variant="subtitle1" fontWeight={700} color="text.primary">
          Additional Lines
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5} mb={2.5}>
          Add up to {MAX_LINES} additional lines to share your plan.
        </Typography>

        <Divider sx={{ mb: 2.5 }} />

        {/* ── Line cards ────────────────────────────────────────── */}
        {lines.length > 0 && (
          <Box mb={2}>
            {lines.map((line) => (
              <LineCard
                key={line.id}
                line={line}
                onUpdate={onUpdateLine}
                onRemove={handleRequestRemove}
              />
            ))}
          </Box>
        )}

        {/* ── Add line CTA or limit message ─────────────────────── */}
        {atLimit ? (
          <Box
            px={2}
            py={1.5}
            sx={{
              backgroundColor: 'rgba(0,0,0,0.03)',
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={500}
            >
              Maximum {MAX_LINES} lines allowed. Remove a line to add another.
            </Typography>
          </Box>
        ) : (
          <PrimaryButton
            onClick={() => setPlanModalOpen(true)}
            startIcon={<AddIcon />}
            aria-label="Add a new line"
            sx={{
              backgroundColor: 'transparent',
              color: 'primary.main',
              border: '1.5px dashed',
              borderColor: 'primary.main',
              '&:hover': {
                backgroundColor: 'rgba(12, 139, 252, 0.06)',
                borderColor: 'primary.dark',
              },
              boxShadow: 'none',
              '&:active': { boxShadow: 'none' },
            }}
          >
            Add line
          </PrimaryButton>
        )}
      </DSCard>

      {/* ── Plan Selection Modal (portal) ────────────────────────── */}
      <PlanSelectionModal
        open={planModalOpen}
        onClose={() => setPlanModalOpen(false)}
        onSelectPlan={handlePlanSelected}
      />

      {/* ── Remove Line Confirmation Modal ───────────────────────── */}
      <RemoveLineModal
        open={removeLineId !== null}
        line={removingLine}
        onClose={() => setRemoveLineId(null)}
        onConfirm={handleConfirmRemove}
      />
    </>
  );
}

AdditionalLinesStep.propTypes = {
  /** Current array of line objects from CheckoutPage state */
  lines: PropTypes.arrayOf(
    PropTypes.shape({
      id:         PropTypes.string.isRequired,
      lineNumber: PropTypes.number.isRequired,
      plan:       PropTypes.object.isRequired,
      simType:    PropTypes.string,
      deviceCare: PropTypes.bool,
      firstName:  PropTypes.string,
      lastName:   PropTypes.string,
      expanded:   PropTypes.bool,
    })
  ).isRequired,
  /** (plan) → void — parent creates the new line and updates state */
  onAddLine: PropTypes.func.isRequired,
  /** (id, partialUpdates) → void */
  onUpdateLine: PropTypes.func.isRequired,
  /** (id) → void — parent removes the line from state */
  onRemoveLine: PropTypes.func.isRequired,
};

export default AdditionalLinesStep;
