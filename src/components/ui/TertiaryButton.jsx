import PropTypes from 'prop-types';
import { Button } from '@mui/material';

/**
 * TertiaryButton – ghost/text button for low-priority actions.
 */
const TertiaryButton = ({ children, fullWidth, disabled, onClick, size, sx, ...rest }) => (
  <Button
    variant="text"
    fullWidth={fullWidth}
    disabled={disabled}
    onClick={onClick}
    size={size}
    sx={{
      color: 'text.secondary',
      '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' },
      ...sx,
    }}
    {...rest}
  >
    {children}
  </Button>
);

TertiaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  sx: PropTypes.object,
};

TertiaryButton.defaultProps = {
  fullWidth: false,
  disabled: false,
  size: 'medium',
};

export default TertiaryButton;
