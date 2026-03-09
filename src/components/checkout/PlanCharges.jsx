import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import ChargeRow from './ChargeRow';

/**
 * PlanCharges – collapsible plan-charges row.
 *
 * @param {number}   total     - Total plan charge amount
 * @param {Array}    lineItems - Individual plan line items [{ label, amount }]
 */
const PlanCharges = ({ total, lineItems }) => (
  <ChargeRow
    label="Plan charges"
    subtitle="Monthly recurring"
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

PlanCharges.propTypes = {
  total: PropTypes.number.isRequired,
  lineItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
    })
  ),
};

PlanCharges.defaultProps = {
  lineItems: [],
};

export default PlanCharges;
