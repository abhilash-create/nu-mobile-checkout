import PropTypes from 'prop-types';
import { InputAdornment } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import DSTextField from '../ui/DSTextField';

/**
 * EmailInput – email text field with optional leading icon and valid-state checkmark.
 *
 * Props
 * ─────
 *  showLeadingIcon  Show envelope icon on the left (used in mobile layout)
 *  isValid          Show green checkmark on the right when true
 *
 * All other DSTextField / MUI TextField props are forwarded.
 */
function EmailInput({ showLeadingIcon, isValid, ...rest }) {
  return (
    <DSTextField
      fullWidth
      type="email"
      InputProps={{
        ...(showLeadingIcon && {
          startAdornment: (
            <InputAdornment position="start">
              <EmailOutlinedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            </InputAdornment>
          ),
        }),
        ...(isValid && {
          endAdornment: (
            <InputAdornment position="end">
              <CheckCircleIcon sx={{ fontSize: 20, color: '#4CAF50' }} />
            </InputAdornment>
          ),
        }),
      }}
      inputProps={{
        'aria-label': 'Email address',
        autoComplete: 'email',
        inputMode: 'email',
      }}
      {...rest}
    />
  );
}

EmailInput.propTypes = {
  showLeadingIcon: PropTypes.bool,
  isValid: PropTypes.bool,
};

EmailInput.defaultProps = {
  showLeadingIcon: false,
  isValid: false,
};

export default EmailInput;
