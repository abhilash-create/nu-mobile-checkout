import PropTypes from 'prop-types';
import { TextField } from '@mui/material';

/**
 * DSTextField – design-system text-field primitive.
 *
 * A thin wrapper around MUI TextField that ensures every text input in the
 * app inherits the correct Figma tokens without repeating sx overrides:
 *
 *   • border-radius  8 px          (from MuiOutlinedInput theme override)
 *   • border color   #D1D5DB       (resting)
 *   • border hover   #9CA3AF
 *   • focus ring     primary.main  #00B5BD
 *   • font-size      0.875 rem     (body2)
 *   • background     #ffffff
 *
 * All values come from the MUI theme – this component adds ZERO inline sx.
 * Pass any standard MUI TextField prop through; `variant` defaults to
 * "outlined" to match the Figma spec.
 */
function DSTextField({
  label,
  placeholder,
  value,
  onChange,
  onKeyDown,
  type,
  size,
  fullWidth,
  disabled,
  error,
  helperText,
  InputProps,
  inputProps,
  multiline,
  rows,
  sx,
  ...rest
}) {
  return (
    <TextField
      variant="outlined"
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      type={type}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled}
      error={error}
      helperText={helperText}
      InputProps={InputProps}
      inputProps={inputProps}
      multiline={multiline}
      rows={rows}
      sx={sx}
      {...rest}
    />
  );
}

DSTextField.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  onKeyDown: PropTypes.func,
  type: PropTypes.string,
  size: PropTypes.oneOf(['small', 'medium']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  error: PropTypes.bool,
  helperText: PropTypes.string,
  InputProps: PropTypes.object,
  inputProps: PropTypes.object,
  multiline: PropTypes.bool,
  rows: PropTypes.number,
  sx: PropTypes.object,
};

DSTextField.defaultProps = {
  type: 'text',
  size: 'medium',
  fullWidth: false,
  disabled: false,
  error: false,
};

export default DSTextField;
