import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Divider,
  Typography,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Link,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';

import DSTextField from '../ui/DSTextField';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';
import EmailInput from './EmailInput';
import PasswordCriteria from './PasswordCriteria';
import { checkEmailExists } from '../../utils/checkEmailExists';

/* ─── State machine constants ────────────────────────────────────────────── */

const S = {
  IDLE: 'IDLE',                     // initial email entry + social auth
  CHECKING: 'CHECKING',             // checkEmailExists API call in progress
  EXISTING_USER: 'EXISTING_USER',   // returning user: password + Sign in
  NEW_USER: 'NEW_USER',             // new user: create password + terms + Continue
};

/* ─── Brand SVG icons ────────────────────────────────────────────────────── */

const AppleSvg = ({ color = 'currentColor' }) => (
  <svg
    width="16" height="20"
    viewBox="0 0 814 1000"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.3-164-39.3c-76.5 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663 0 541.8c0-207.8 135.3-318.1 268.1-318.1 71 0 130.5 46.4 174.1 46.4 43.6 0 112.4-49 192.1-49 30.8 0 119.9 2.8 181.8 71.9zm-192.1-112.9c25.7-30.8 43.5-73.1 43.5-115.4 0-5.8-.6-11.7-1.9-16.9-41.5 1.9-91 28.2-121.9 59.7-25.2 27.2-48 70.7-48 113.1 0 6.5 1.3 13 1.9 15.2 2.6.6 6.5 1.3 10.4 1.3 37.5 0 85.2-24.5 116-57z" />
  </svg>
);

const GoogleSvg = () => (
  <svg
    width="18" height="18"
    viewBox="0 0 18 18"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908C18.616 12.795 17.64 11.127 17.64 9.2z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
    <path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" />
  </svg>
);

/* ─── "Or use email" divider ─────────────────────────────────────────────── */

function EmailDivider({ uppercase }) {
  return (
    <Box display="flex" alignItems="center" gap={1.5} aria-hidden="true">
      <Divider sx={{ flex: 1 }} />
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          whiteSpace: 'nowrap',
          letterSpacing: uppercase ? '0.1em' : 0,
          textTransform: uppercase ? 'uppercase' : 'none',
          fontSize: '0.7rem',
          fontWeight: 500,
        }}
      >
        {uppercase ? 'OR USE EMAIL' : 'Or use email'}
      </Typography>
      <Divider sx={{ flex: 1 }} />
    </Box>
  );
}

/* ─── PasswordField ──────────────────────────────────────────────────────── */

function PasswordField({ value, onChange, onKeyDown, placeholder, label }) {
  const [show, setShow] = useState(false);
  return (
    <DSTextField
      fullWidth
      type={show ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              onClick={() => setShow((v) => !v)}
              edge="end"
              size="small"
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show
                ? <VisibilityOffOutlinedIcon sx={{ fontSize: 18 }} />
                : <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />
              }
            </IconButton>
          </InputAdornment>
        ),
      }}
      inputProps={{ 'aria-label': label }}
    />
  );
}

/* ─── CheckoutForm ───────────────────────────────────────────────────────── */

/**
 * CheckoutForm – account-access state machine for the checkout flow.
 *
 * State transitions
 * ─────────────────
 *  IDLE          →  (valid email submitted)  →  CHECKING
 *  CHECKING      →  (existing user found)    →  EXISTING_USER
 *  CHECKING      →  (new email)              →  NEW_USER
 *  EXISTING_USER →  (sign in)                →  calls onSignIn()
 *  NEW_USER      →  (continue)               →  calls onContinue()
 *
 * Hidden when not IDLE
 * ────────────────────
 *  • Apple / Google social auth buttons
 *  • "Or use email" divider
 */
function CheckoutForm({
  onSignIn,
  onContinue,
  onAppleSignIn,
  onGoogleSignIn,
  onEmailChange,
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [formState, setFormState] = useState(S.IDLE);
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [terms, setTerms]         = useState(false);

  /* ── Derived state ──────────────────────────────────────────────────── */
  const EMAIL_RE     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmail = EMAIL_RE.test(email.trim());

  const pwLongEnough  = password.length >= 8;
  const pwHasNumber   = /\d/.test(password);
  const isValidPw     = pwLongEnough && pwHasNumber;

  const isIdle         = formState === S.IDLE;
  const isChecking     = formState === S.CHECKING;
  const isExisting     = formState === S.EXISTING_USER;
  const isNew          = formState === S.NEW_USER;
  const isPostCheck    = isExisting || isNew;

  /* ── Event handlers ─────────────────────────────────────────────────── */
  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    onEmailChange?.(val);
    // Let the user edit their email after a check without getting stuck
    if (isPostCheck) {
      setFormState(S.IDLE);
      setPassword('');
      setTerms(false);
    }
  };

  const handleCheckEmail = async () => {
    if (!isValidEmail || !isIdle) return;
    setFormState(S.CHECKING);
    try {
      const exists = await checkEmailExists(email.trim());
      setFormState(exists ? S.EXISTING_USER : S.NEW_USER);
    } catch {
      setFormState(S.IDLE);
    }
  };

  const handleSignIn = () => {
    if (password.length > 0 && isExisting) onSignIn?.(email.trim(), password);
  };

  const handleContinue = () => {
    if (isValidPw && terms && isNew) onContinue?.(email.trim(), password);
  };

  /* ── Render ─────────────────────────────────────────────────────────── */
  return (
    <Box>

      {/* ── Desktop heading ──────────────────────────────────── */}
      {!isMobile && (
        <>
          <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
            Checkout
          </Typography>
          <Typography variant="h5" fontWeight={700} mb={2.5}>
            Set up your account
          </Typography>
          <Divider sx={{ mb: 3 }} />
        </>
      )}

      {/* ── Mobile card title ────────────────────────────────── */}
      {isMobile && (
        <Typography variant="subtitle1" fontWeight={700} mb={2.5}>
          Account Access
        </Typography>
      )}

      {/* ── Existing-user welcome banner ─────────────────────── */}
      {isExisting && (
        <Box
          mb={2.5} px={2} py={1.25}
          sx={{
            backgroundColor: 'rgba(12, 139, 252, 0.06)',
            borderRadius: `${theme.shape.borderRadius}px`,
            border: '1px solid rgba(12, 139, 252, 0.20)',
          }}
        >
          <Typography variant="body2" fontWeight={600} color="primary.main">
            Welcome back!
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Sign in to continue your purchase.
          </Typography>
        </Box>
      )}

      {/* ── Social auth (IDLE only) ───────────────────────────── */}
      {isIdle && (
        <>
          {isMobile ? (
            <Box display="flex" flexDirection="column" gap={1.5} mb={2.5}>
              {/* Apple brand guideline: solid black */}
              <PrimaryButton
                fullWidth
                startIcon={<AppleSvg color="#fff" />}
                onClick={onAppleSignIn}
                aria-label="Continue with Apple"
                sx={{ backgroundColor: '#000000', '&:hover': { backgroundColor: '#1a1a1a' } }}
              >
                Continue with Apple
              </PrimaryButton>
              <SecondaryButton
                fullWidth
                startIcon={<GoogleSvg />}
                onClick={onGoogleSignIn}
                aria-label="Continue with Google"
              >
                Continue with Google
              </SecondaryButton>
            </Box>
          ) : (
            <Box display="flex" gap={2} mb={3}>
              <SecondaryButton
                fullWidth
                startIcon={<AppleSvg color="#1A1A1A" />}
                onClick={onAppleSignIn}
                aria-label="Continue with Apple"
              >
                Continue with Apple
              </SecondaryButton>
              <SecondaryButton
                fullWidth
                startIcon={<GoogleSvg />}
                onClick={onGoogleSignIn}
                aria-label="Continue with Google"
              >
                Continue with Google
              </SecondaryButton>
            </Box>
          )}
          <Box mb={isMobile ? 2 : 2.5}>
            <EmailDivider uppercase={isMobile} />
          </Box>
        </>
      )}

      {/* ── Email label (desktop) ────────────────────────────── */}
      {!isMobile && (
        <Typography variant="body2" fontWeight={500} color="text.primary" mb={1}>
          Email address
        </Typography>
      )}

      {/* ── Email input ──────────────────────────────────────── */}
      <EmailInput
        value={email}
        onChange={handleEmailChange}
        onKeyDown={(e) => e.key === 'Enter' && handleCheckEmail()}
        placeholder={isMobile ? 'Email address' : 'Enter your email address'}
        showLeadingIcon={isMobile}
        isValid={isValidEmail && isPostCheck}
        disabled={isPostCheck || isChecking}
        sx={{ mb: 2 }}
      />

      {/* ── IDLE / CHECKING: Continue to check email ─────────── */}
      {(isIdle || isChecking) && (
        <PrimaryButton
          fullWidth
          disabled={!isValidEmail || isChecking}
          onClick={handleCheckEmail}
          aria-label="Continue with email"
          startIcon={isChecking
            ? <CircularProgress size={16} color="inherit" thickness={5} />
            : null
          }
        >
          {isChecking ? 'Checking…' : 'Continue'}
        </PrimaryButton>
      )}

      {/* ── EXISTING USER: password + Sign in ────────────────── */}
      {isExisting && (
        <>
          <Typography variant="body2" fontWeight={500} color="text.primary" mb={1}>
            Password
          </Typography>
          <PasswordField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
            placeholder="Enter your password"
            label="Password"
          />
          <PrimaryButton
            fullWidth
            disabled={password.length === 0}
            onClick={handleSignIn}
            aria-label="Sign in"
            sx={{ mt: 2, mb: 1.5 }}
          >
            Sign in
          </PrimaryButton>
          <Box textAlign="center">
            <Link
              href="#"
              variant="caption"
              color="primary"
              underline="hover"
              onClick={(e) => e.preventDefault()}
            >
              Forgot password?
            </Link>
          </Box>
        </>
      )}

      {/* ── NEW USER: create password + criteria + terms ──────── */}
      {isNew && (
        <>
          <Typography variant="body2" fontWeight={500} color="text.primary" mb={1}>
            Create a password
          </Typography>
          <PasswordField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter a password"
            label="Create password"
          />
          <PasswordCriteria password={password} />
          <FormControlLabel
            control={
              <Checkbox
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                color="primary"
                size="small"
              />
            }
            label={
              <Typography variant="caption" color="text.secondary">
                I agree to the{' '}
                <Link
                  href="#"
                  color="primary"
                  underline="hover"
                  onClick={(e) => e.preventDefault()}
                >
                  Terms and Conditions
                </Link>
              </Typography>
            }
            sx={{
              mt: 2, mb: 2,
              alignItems: 'flex-start',
              '& .MuiFormControlLabel-label': { mt: '2px' },
            }}
          />
          <PrimaryButton
            fullWidth
            disabled={!isValidPw || !terms}
            onClick={handleContinue}
            aria-label="Continue"
          >
            Continue
          </PrimaryButton>
        </>
      )}

    </Box>
  );
}

CheckoutForm.propTypes = {
  /** Called with (email, password) when existing user signs in */
  onSignIn: PropTypes.func,
  /** Called with (email, password) when new user completes registration */
  onContinue: PropTypes.func,
  onAppleSignIn: PropTypes.func,
  onGoogleSignIn: PropTypes.func,
  /** Called on every email keystroke — useful for parent state tracking */
  onEmailChange: PropTypes.func,
};

export default CheckoutForm;
