import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import ChargeRow from './ChargeRow';

/**
 * DeviceCharges – collapsible device-charges row.
 *
 * @param {number}   total     - Total device charge amount
 * @param {Array}    lineItems - Individual device line items [{ label, amount }]
 */
const DeviceCharges = ({ total, lineItems }) => (
  <ChargeRow
    label="Device charges"
    subtitle="One-time payment"
    amount={`$${total.toFixed(2)}`}
    showDivider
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

DeviceCharges.propTypes = {
  total: PropTypes.number.isRequired,
  lineItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
    })
  ),
};

DeviceCharges.defaultProps = {
  lineItems: [],
};

export default DeviceCharges;
