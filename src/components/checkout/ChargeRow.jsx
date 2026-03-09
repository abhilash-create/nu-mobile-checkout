import { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Collapse, Divider } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

/**
 * ChargeRow – collapsible charge category row in the order summary.
 *
 * Clicking anywhere on the row expands/collapses the children slot,
 * which is intended for line-item breakdowns.
 */
const ChargeRow = ({
  label,
  subtitle,
  amount,
  children,
  defaultExpanded,
  showDivider,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const hasChildren = Boolean(children);

  return (
    <>
      <Box
        component="button"
        onClick={() => hasChildren && setExpanded((prev) => !prev)}
        aria-expanded={hasChildren ? expanded : undefined}
        aria-label={`${label}${subtitle ? `, ${subtitle}` : ''}: ${amount}${hasChildren ? `. ${expanded ? 'Collapse' : 'Expand'} details.` : ''}`}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          width: '100%',
          py: 2,
          px: 0,
          background: 'none',
          border: 'none',
          cursor: hasChildren ? 'pointer' : 'default',
          textAlign: 'left',
          WebkitTapHighlightColor: 'transparent',
          '&:hover': hasChildren ? { opacity: 0.75 } : {},
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2,
            borderRadius: '4px',
          },
        }}
      >
        {/* Left: chevron + label + subtitle */}
        <Box display="flex" alignItems="flex-start" gap={1}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mt: '1px',
              color: 'text.secondary',
              flexShrink: 0,
            }}
          >
            {expanded ? (
              <KeyboardArrowUpIcon sx={{ fontSize: 18 }} />
            ) : (
              <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
            )}
          </Box>

          <Box>
            <Typography
              variant="body2"
              fontWeight={500}
              color="text.primary"
              lineHeight={1.4}
            >
              {label}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" display="block">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Right: amount */}
        <Typography
          variant="body2"
          fontWeight={600}
          color="text.primary"
          sx={{ ml: 2, flexShrink: 0 }}
        >
          {amount}
        </Typography>
      </Box>

      {/* Expanded line items */}
      {hasChildren && (
        <Collapse in={expanded} unmountOnExit>
          <Box pb={1.5} pl={3.5}>
            {children}
          </Box>
        </Collapse>
      )}

      {showDivider && <Divider />}
    </>
  );
};

ChargeRow.propTypes = {
  label: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  /** Formatted currency string, e.g. "$73.70" */
  amount: PropTypes.string.isRequired,
  /** Line-item detail content shown when expanded */
  children: PropTypes.node,
  defaultExpanded: PropTypes.bool,
  showDivider: PropTypes.bool,
};

ChargeRow.defaultProps = {
  defaultExpanded: false,
  showDivider: true,
};

export default ChargeRow;
