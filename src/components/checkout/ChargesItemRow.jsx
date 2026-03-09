import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

/**
 * ChargesItemRow – a single line-item row inside a ChargesAccordion.
 *
 * Renders a label on the left and a formatted amount on the right.
 * Used as a direct child of ChargesAccordion's lineItems slot.
 *
 * @param {string} label  - Description of the line item
 * @param {string} amount - Pre-formatted amount string (e.g. "$65.00")
 */
const ChargesItemRow = ({ label, amount }) => (
  <Box
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    mb={0.75}
  >
    <Typography variant="caption" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="caption" fontWeight={500} color="text.primary">
      {amount}
    </Typography>
  </Box>
);

ChargesItemRow.propTypes = {
  /** Description of the line item */
  label: PropTypes.string.isRequired,
  /** Pre-formatted amount string, e.g. "$65.00" */
  amount: PropTypes.string.isRequired,
};

export default ChargesItemRow;
