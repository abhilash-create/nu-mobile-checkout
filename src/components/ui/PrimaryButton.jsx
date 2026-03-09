import PropTypes from 'prop-types';
import { Button } from '@mui/material';

/**
 * PrimaryButton – contained brand CTA.
 * Wraps MUI Button with consistent pill shape and brand colour.
 */
const PrimaryButton = ({ children, fullWidth, disabled, onClick, size, sx, ...rest }) => (
  <Button
    variant="contained"
    color="primary"
    fullWidth={fullWidth}
    disabled={disabled}
    onClick={onClick}
    size={size}
    sx={sx}
    {...rest}
  >
    {children}
  </Button>
);

PrimaryButton.propTypes = {
  children: PropTypes.node.isRequired,
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  sx: PropTypes.object,
};

PrimaryButton.defaultProps = {
  fullWidth: false,
  disabled: false,
  size: 'medium',
};

export default PrimaryButton;
