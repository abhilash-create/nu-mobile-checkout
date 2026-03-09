import PropTypes from 'prop-types';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

/**
 * DSAccordion – design-system accordion primitive.
 *
 * Wraps MUI Accordion / AccordionSummary / AccordionDetails and picks up
 * all Figma tokens from the theme without any inline sx:
 *
 *   • background   transparent        (MuiAccordion override)
 *   • elevation    0                  (no shadow)
 *   • chevron      LEFT side          (flexDirection: row-reverse on Summary)
 *   • expand icon  color text.secondary  #757575
 *   • details      24 px left-indent  (aligns text under label, not icon)
 *
 * Props
 * ─────
 * @param {React.ReactNode} summary      - Content rendered inside AccordionSummary
 * @param {React.ReactNode} children     - Content rendered inside AccordionDetails
 * @param {boolean}  defaultExpanded     - Start open
 * @param {boolean}  expanded            - Controlled expanded state
 * @param {Function} onChange            - Controlled change handler
 * @param {string}   id                  - Forwarded to AccordionSummary `id` attr
 * @param {string}   ariaControls        - Forwarded to AccordionSummary aria-controls
 */
function DSAccordion({
  summary,
  children,
  defaultExpanded,
  expanded,
  onChange,
  id,
  ariaControls,
}) {
  const controlled = expanded !== undefined;

  return (
    <Accordion
      defaultExpanded={!controlled ? defaultExpanded : undefined}
      expanded={controlled ? expanded : undefined}
      onChange={onChange}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ fontSize: 18 }} />}
        id={id}
        aria-controls={ariaControls}
      >
        {summary}
      </AccordionSummary>
      {children && (
        <AccordionDetails>
          {children}
        </AccordionDetails>
      )}
    </Accordion>
  );
}

DSAccordion.propTypes = {
  /** Content for the summary / header row */
  summary: PropTypes.node.isRequired,
  /** Content shown when expanded (line items, etc.) */
  children: PropTypes.node,
  /** Uncontrolled: start expanded */
  defaultExpanded: PropTypes.bool,
  /** Controlled: current expanded state */
  expanded: PropTypes.bool,
  /** Controlled: change handler (event, isExpanded) */
  onChange: PropTypes.func,
  /** AccordionSummary id attr (aria) */
  id: PropTypes.string,
  /** AccordionSummary aria-controls attr */
  ariaControls: PropTypes.string,
};

DSAccordion.defaultProps = {
  defaultExpanded: false,
};

export default DSAccordion;
