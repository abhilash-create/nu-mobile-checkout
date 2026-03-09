import PropTypes from 'prop-types';

import DSCard from '../ui/DSCard';
import CheckoutForm from './CheckoutForm';

/**
 * AccountAccessCard – wraps CheckoutForm in the DSCard chrome.
 *
 * All form state, email-existence logic, and conditional UI live in
 * CheckoutForm.  This component is purely responsible for the card
 * container (border, radius, padding) via DSCard.
 */
function AccountAccessCard({
  onSignIn,
  onContinue,
  onAppleSignIn,
  onGoogleSignIn,
  onEmailChange,
}) {
  return (
    <DSCard>
      <CheckoutForm
        onSignIn={onSignIn}
        onContinue={onContinue}
        onAppleSignIn={onAppleSignIn}
        onGoogleSignIn={onGoogleSignIn}
        onEmailChange={onEmailChange}
      />
    </DSCard>
  );
}

AccountAccessCard.propTypes = {
  onSignIn: PropTypes.func,
  onContinue: PropTypes.func,
  onAppleSignIn: PropTypes.func,
  onGoogleSignIn: PropTypes.func,
  onEmailChange: PropTypes.func,
};

export default AccountAccessCard;
