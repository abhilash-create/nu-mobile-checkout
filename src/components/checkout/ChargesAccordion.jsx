import { useId } from 'react';
import PropTypes from 'prop-types';
import { Typography, Box, Divider } from '@mui/material';
import { useTheme } from '@mui/material/styles';

import DSAccordion from '../ui/DSAccordion';
import ChargesItemRow from './ChargesItemRow';

/**
 * ChargesAccordion – reusable collapsible charge-category block.
 *
 * Design system usage
 * ───────────────────
 *  DSAccordion     Wraps MUI Accordion with all Figma tokens from theme
 *                  (transparent bg, no elevation, chevron on LEFT, 24px indent)
 *  ChargesItemRow  Individual line-item rows (caption font, text.secondary)
 *
 * React useId() ensures unique aria-controls / id per instance so the same
 * title can appear in both desktop sidebar and mobile bottom sheet without
 * conflicting DOM ids.
 */
function ChargesAccordion({
  title,
  subtitle,
  total,
  lineItems,
  defaultExpanded,
  showDivider,
}) {
  const theme = useTheme();
  const uid = useId();

  // Summary row: title + subtitle on the left, total on the right.
  // This Box fills the space to the right of the expand icon (which is
  // positioned on the LEFT by the theme's flexDirection: row-reverse).
  const summary = (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}
    >
      <Box>
        <Typography variant="body2" fontWeight={500} color="text.primary" lineHeight={1.4}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary" display="block">
            {subtitle}
          </Typography>
        )}
      </Box>

      <Typography
        variant="body2"
        fontWeight={600}
        color="text.primary"
        sx={{ ml: 2, flexShrink: 0 }}
      >
        {total}
      </Typography>
    </Box>
  );

  return (
    <>
      <DSAccordion
        summary={summary}
        defaultExpanded={defaultExpanded}
        id={`charges-${uid}-header`}
        ariaControls={`charges-${uid}-content`}
      >
        {lineItems.length > 0 && (
          <Box id={`charges-${uid}-content`}>
            {lineItems.map((item) => (
              <ChargesItemRow key={item.label} label={item.label} amount={item.amount} />
            ))}
          </Box>
        )}
      </DSAccordion>

      {showDivider && <Divider />}
    </>
  );
}

ChargesAccordion.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  total: PropTypes.string.isRequired,
  lineItems: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
    })
  ),
  defaultExpanded: PropTypes.bool,
  showDivider: PropTypes.bool,
};

ChargesAccordion.defaultProps = {
  lineItems: [],
  defaultExpanded: false,
  showDivider: true,
};

export default ChargesAccordion;
