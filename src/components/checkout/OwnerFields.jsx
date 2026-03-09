import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

import DSTextField from '../ui/DSTextField';

/**
 * OwnerFields – First name + Last name inputs for the Account Owner form.
 *
 * Layout
 * ──────
 *  Desktop (sm+): side-by-side with equal width columns
 *  Mobile (xs):   stacked full-width
 *
 * Pre-fill
 * ────────
 *  Pass `initialFirstName` / `initialLastName` to pre-populate the fields
 *  when account data is available (e.g. returning users).
 */
function OwnerFields({ firstName, lastName, onFirstNameChange, onLastNameChange }) {
  return (
    <Box>
      <Box
        display="grid"
        gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr' }}
        gap={1.5}
      >
        <DSTextField
          fullWidth
          label="First name"
          value={firstName}
          onChange={(e) => onFirstNameChange(e.target.value)}
          inputProps={{ 'aria-label': 'First name', autoComplete: 'given-name' }}
        />
        <DSTextField
          fullWidth
          label="Last name"
          value={lastName}
          onChange={(e) => onLastNameChange(e.target.value)}
          inputProps={{ 'aria-label': 'Last name', autoComplete: 'family-name' }}
        />
      </Box>
      <Typography variant="caption" color="text.secondary" mt={1} display="block">
        Pre-filled from your account details.
      </Typography>
    </Box>
  );
}

OwnerFields.propTypes = {
  firstName: PropTypes.string.isRequired,
  lastName: PropTypes.string.isRequired,
  onFirstNameChange: PropTypes.func.isRequired,
  onLastNameChange: PropTypes.func.isRequired,
};

export default OwnerFields;
