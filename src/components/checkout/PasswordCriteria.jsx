import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

/**
 * Password validation rules.
 * Add more criteria here without changing the component.
 */
const CRITERIA = [
  {
    key: 'length',
    label: 'At least 8 characters',
    test: (pw) => pw.length >= 8,
  },
  {
    key: 'numeric',
    label: 'At least 1 numeric character',
    test: (pw) => /\d/.test(pw),
  },
];

/**
 * PasswordCriteria – displays dynamic password-strength rules.
 *
 * Each criterion shows a filled green checkmark when met and a grey
 * empty circle when not.  Criteria only activate once the user has
 * typed at least one character.
 */
function PasswordCriteria({ password }) {
  const hasInput = password.length > 0;

  return (
    <Box display="flex" flexDirection="column" gap={0.75} mt={1.5}>
      {CRITERIA.map(({ key, label, test }) => {
        const met = hasInput && test(password);
        return (
          <Box key={key} display="flex" alignItems="center" gap={0.75}>
            {met ? (
              <CheckCircleIcon
                sx={{ fontSize: 16, color: '#4CAF50', flexShrink: 0 }}
              />
            ) : (
              <RadioButtonUncheckedIcon
                sx={{ fontSize: 16, color: 'text.disabled', flexShrink: 0 }}
              />
            )}
            <Typography
              variant="caption"
              color={met ? 'text.primary' : 'text.secondary'}
            >
              {label}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}

PasswordCriteria.propTypes = {
  /** Current password string — passed live as the user types. */
  password: PropTypes.string.isRequired,
};

export default PasswordCriteria;
