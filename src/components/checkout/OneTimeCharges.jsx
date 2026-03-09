import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import ChargeRow from './ChargeRow';

/**
 * OneTimeCharges – collapsible one-time charges row (activation, SIM, etc.).
 *
 * @param {number}   total     - Total one-time charge amount
 * @param {Array}    lineItems - Individual one-time line items [{ label, amount }]
 */
const OneTimeCharges = ({ total, lineItems }) => (
  <ChargeRow
    label="One-time charges"
    amount={`$${total.toFixed(2)}`}
    showDivider={false}
  >
    {lineItems.length > 0 && (
      <Box>
        {lineItems.map((item) => (
          <Box
            key={item.label}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={0.75}
          >
            <Typography variant="caption" color="text.secondary">
              {item.label}
            </Typography>
            <Typography variant="caption" fontWeight={500} color="text.primary">
              {item.amount}
            </Typography>
          </Box>
        ))}
      </Box>
    )}
  </ChargeRow>
);

OneTimeCharges.propTypes = {
  total: PropTypes.number.isRequired,
  lineItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
    })
  ),
};

OneTimeCharges.defaultProps = {
  lineItems: [],
};

export default OneTimeCharges;
