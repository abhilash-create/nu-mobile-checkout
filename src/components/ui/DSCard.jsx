import PropTypes from 'prop-types';
import { Card, CardContent } from '@mui/material';

/**
 * DSCard – design-system card primitive.
 *
 * Picks up Figma card tokens from the MUI theme (no inline sx):
 *
 *   • elevation      0             (no box-shadow)
 *   • border         1 px solid    #EBEBEB
 *   • border-radius  12 px
 *   • background     #ffffff
 *   • padding        24 px         (via MuiCardContent override)
 *
 * Use `noPadding` to suppress the inner CardContent wrapper (useful when
 * the caller needs full control of the card's internal layout).
 */
function DSCard({ children, noPadding, sx, contentSx, ...rest }) {
  return (
    <Card sx={sx} {...rest}>
      {noPadding ? children : (
        <CardContent sx={contentSx}>
          {children}
        </CardContent>
      )}
    </Card>
  );
}

DSCard.propTypes = {
  children: PropTypes.node.isRequired,
  /** Skip the inner CardContent wrapper */
  noPadding: PropTypes.bool,
  /** sx forwarded to the root Card element */
  sx: PropTypes.object,
  /** sx forwarded to the inner CardContent (ignored when noPadding=true) */
  contentSx: PropTypes.object,
};

DSCard.defaultProps = {
  noPadding: false,
};

export default DSCard;
