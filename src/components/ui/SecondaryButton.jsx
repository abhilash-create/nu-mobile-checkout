import PropTypes from 'prop-types';
import { Button } from '@mui/material';

/**
 * SecondaryButton – outlined button for secondary actions.
 */
const SecondaryButton = ({ children, fullWidth, disabled, onClick, size, startIcon, sx, ...rest }) => (
  <Button
    variant="outlined"
    fullWidth={fullWidth}
    disabled={disabled}
    onClick={onClick}
    size={size}
    startIcon={startIcon}
    sx={{
      borderColor: '#D1D5DB',
      color: 'text.primary',
      '&:hover': {
        borderColor: '#9CA3AF',
        backgroundColor: 'rgba(0,0,0,0.02)',
      },
      ...sx,
    }}
    {...rest}
  >
    {children}
  </Button>
);

SecondaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  startIcon: PropTypes.node,
  sx: PropTypes.object,
};

SecondaryButton.defaultProps = {
  fullWidth: false,
  disabled: false,
  size: 'medium',
};

export default SecondaryButton;
