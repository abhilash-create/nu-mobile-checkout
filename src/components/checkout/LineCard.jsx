import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Divider,
  Collapse,
  IconButton,
  Link,
  Chip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import SimCardOutlinedIcon from '@mui/icons-material/SimCardOutlined';

import DSCard from '../ui/DSCard';
import DSTextField from '../ui/DSTextField';
import SimSelection from './SimSelection';
import DeviceCareToggle from './DeviceCareToggle';
import SimTypeModal from './SimTypeModal';

/**
 * LineCard – expandable card representing a single additional line.
 *
 * Collapsed state (default after confirmation)
 * ─────────────────────────────────────────────
 *  Shows line number, plan name chip, and SIM type — all on one compact row.
 *  Example:  Line 3  |  Premium Plan · eSIM
 *
 * Expanded state (default when newly added)
 * ──────────────────────────────────────────
 *  First name (optional), Last name (optional),
 *  SIM type selection (Change → opens SimTypeModal),
 *  Device Care toggle, Remove line link.
 *
 * Props
 * ─────
 *  line        Line data object from CheckoutPage state
 *  onUpdate    (id, updates) → called with partial line updates
 *  onRemove    (id) → called when user confirms removal
 */
function LineCard({ line, onUpdate, onRemove }) {
  const [expanded,     setExpanded]     = useState(line.expanded ?? true);
  const [simModalOpen, setSimModalOpen] = useState(false);
  const [firstName,    setFirstName]    = useState(line.firstName || '');
  const [lastName,     setLastName]     = useState(line.lastName  || '');

  /* ── Derived labels ────────────────────────────────────────────── */
  const simLabel    = line.simType === 'esim' ? 'eSIM' : 'Physical SIM';
  const displayName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

  /* ── Handlers ──────────────────────────────────────────────────── */
  const commitNames = () => {
    onUpdate(line.id, {
      firstName: firstName.trim(),
      lastName:  lastName.trim(),
    });
  };

  const handleSimConfirm = (newType) => {
    onUpdate(line.id, { simType: newType });
    setSimModalOpen(false);
  };

  const handleDeviceCareChange = (checked) => {
    onUpdate(line.id, { deviceCare: checked });
  };

  /* ── Render ────────────────────────────────────────────────────── */
  return (
    <DSCard
      id={`line-card-${line.id}`}
      sx={{ mb: 2 }}
    >

      {/* ── Header row – always visible, click to toggle ──────────── */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        onClick={() => setExpanded((v) => !v)}
        sx={{ cursor: 'pointer', userSelect: 'none' }}
        role="button"
        aria-expanded={expanded}
        aria-label={`Line ${line.lineNumber} – ${line.plan.name}`}
      >
        <Box flex={1} minWidth={0}>
          <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
            <Typography variant="body2" fontWeight={700} color="text.primary">
              Line {line.lineNumber}
            </Typography>
            <Chip
              label={line.plan.name}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.7rem',
                fontWeight: 600,
                backgroundColor: 'rgba(12, 139, 252, 0.1)',
                color: 'primary.main',
                borderRadius: '4px',
              }}
            />
          </Box>
          <Box display="flex" alignItems="center" gap={0.5} mt={0.25}>
            <SimCardOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {simLabel}
            </Typography>
            {displayName && (
              <>
                <Typography variant="caption" color="text.secondary">·</Typography>
                <Typography variant="caption" color="text.secondary">
                  {displayName}
                </Typography>
              </>
            )}
          </Box>
        </Box>

        <IconButton
          size="small"
          aria-label={expanded ? 'Collapse line details' : 'Expand line details'}
          sx={{ flexShrink: 0, mt: -0.5 }}
          onClick={(e) => { e.stopPropagation(); setExpanded((v) => !v); }}
        >
          {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>

      {/* ── Expanded details ─────────────────────────────────────────── */}
      <Collapse in={expanded} unmountOnExit>
        <Divider sx={{ mt: 2, mb: 2.5 }} />

        {/* Name fields (optional) */}
        <Box
          display="grid"
          gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr' }}
          gap={1.5}
          mb={2.5}
        >
          <DSTextField
            fullWidth
            label="First name (optional)"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onBlur={commitNames}
            inputProps={{ 'aria-label': `Line ${line.lineNumber} first name`, autoComplete: 'given-name' }}
          />
          <DSTextField
            fullWidth
            label="Last name (optional)"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            onBlur={commitNames}
            inputProps={{ 'aria-label': `Line ${line.lineNumber} last name`, autoComplete: 'family-name' }}
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* SIM selection */}
        <Box mb={1.5}>
          <SimSelection
            value={line.simType}
            onChangeRequest={() => setSimModalOpen(true)}
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Device Care toggle */}
        <Box mb={2.5}>
          <DeviceCareToggle
            checked={line.deviceCare}
            onChange={handleDeviceCareChange}
          />
        </Box>

        {/* Remove line */}
        <Box display="flex" justifyContent="flex-end">
          <Link
            href="#"
            variant="caption"
            underline="hover"
            fontWeight={600}
            onClick={(e) => {
              e.preventDefault();
              onRemove(line.id);
            }}
            sx={{ color: 'error.main' }}
            aria-label={`Remove line ${line.lineNumber}`}
          >
            Remove line
          </Link>
        </Box>
      </Collapse>

      {/* SIM Type Modal */}
      <SimTypeModal
        open={simModalOpen}
        value={line.simType}
        onClose={() => setSimModalOpen(false)}
        onConfirm={handleSimConfirm}
      />

    </DSCard>
  );
}

LineCard.propTypes = {
  line: PropTypes.shape({
    id:         PropTypes.string.isRequired,
    lineNumber: PropTypes.number.isRequired,
    plan:       PropTypes.shape({
      id:    PropTypes.string.isRequired,
      name:  PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    }).isRequired,
    simType:    PropTypes.oneOf(['esim', 'physical']),
    deviceCare: PropTypes.bool,
    firstName:  PropTypes.string,
    lastName:   PropTypes.string,
    expanded:   PropTypes.bool,
  }).isRequired,
  /** (id, partialUpdates) → void */
  onUpdate: PropTypes.func.isRequired,
  /** (id) → void — bubbles up to parent which shows RemoveLineModal */
  onRemove: PropTypes.func.isRequired,
};

export default LineCard;
