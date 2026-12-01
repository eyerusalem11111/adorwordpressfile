import React, { useState, useEffect } from 'react';
import { verifyPasswordResetCode, confirmPasswordReset } from 'firebase/auth';
import { auth } from '../firebase';
import { PasswordValidatorField } from './PasswordValidatorField';
import { validatePassword } from '../utils/passwordUtils';
import { AdorLogo } from './AdorLogo';
import { 
  ShieldCheck, 
  KeyRound, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Lock, 
  Eye, 
  EyeOff,
  Mail
} from 'lucide-react';
import { SupportedLanguage } from '../types';

export interface FirebasePasswordResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  oobCode: string;
  onSuccess: (email: string, newPass: string) => void;
  language?: SupportedLanguage;
}

export const FirebasePasswordResetModal: React.FC<FirebasePasswordResetModalProps> = ({
  isOpen,
  onClose,
  oobCode,
  onSuccess,
  language = 'en',
}) => {
  const [isVerifying, setIsVerifying] = useState(true);
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [verifyError, setVerifyError] = useState('');
  
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!isOpen || !oobCode) return;
    
    let isMounted = true;
    setIsVerifying(true);
    setVerifyError('');
    setSubmitError('');
    setIsDone(false);

    // Verify cryptographic one-time token with Firebase Auth
    verifyPasswordResetCode(auth, oobCode)
      .then((email) => {
        if (isMounted) {
          setVerifiedEmail(email);
          setIsVerifying(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Firebase verifyPasswordResetCode error:', err);
          let msg = 'This password reset link is invalid, has already been used, or has expired.';
          if (err.code === 'auth/expired-action-code') {
            msg = 'This password reset link has expired. Please request a new reset email.';
          } else if (err.code === 'auth/invalid-action-code') {
            msg = 'This password reset code is invalid. Please request a new link.';
          }
          setVerifyError(msg);
          setIsVerifying(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, oobCode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const check = validatePassword(newPassword);
    if (!check.isValid) {
      setSubmitError('The new password must be 9-14 characters with uppercase, lowercase, and special characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setSubmitError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Cryptographically commit password change to Firebase Authentication
      await confirmPasswordReset(auth, oobCode, newPassword);

      // Also persist locally for session consistency
      if (verifiedEmail) {
        try {
          localStorage.setItem(`ador_password_${verifiedEmail.toLowerCase()}`, newPassword);
          localStorage.removeItem('ador_password_reset_state');
        } catch (e) {}
      }

      setIsDone(true);
      onSuccess(verifiedEmail, newPassword);
    } catch (err: any) {
      console.error('Firebase confirmPasswordReset error:', err);
      setSubmitError(err.message || 'Failed to update password. Link may have expired.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden overscroll-contain bg-[#004AAD]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 animate-fade-in"
    >
      <div className="app-modal-container relative w-full max-w-md max-h-[90vh] h-fit bg-white dark:bg-[#004AAD] rounded-2xl shadow-2xl border border-[#004AAD] dark:border-white text-[#004AAD] dark:text-white overflow-hidden my-auto flex flex-col">
        
        {/* Header - Strictly #004AAD Brand Blue and White with Far Top-Right Snapped 'X' */}
        <div className="bg-[#004AAD] text-white p-5 text-center relative shrink-0 border-b border-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Password Reset modal"
            className="monthly-report-exit-btn absolute top-3 right-3 z-50 w-8 h-8 rounded-full bg-[#004AAD] hover:bg-[#004AAD] text-white flex items-center justify-center transition cursor-pointer text-sm font-bold"
          >
            ✕
          </button>
          
          <div className="flex justify-center mb-2.5">
            <AdorLogo variant="badge" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#004AAD] text-white border border-white mb-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            <span>Firebase Security Portal</span>
          </div>

          <h2 className="text-xl font-black tracking-tight">
            Secure Password Reset
          </h2>
          <p className="text-xs text-white mt-1 max-w-xs mx-auto">
            Official Firebase Authentication link verified
          </p>
        </div>

        <div className="app-modal-body p-5 space-y-4">
          {/* Verification in Progress */}
          {isVerifying && (
            <div className="py-8 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-[#004AAD] animate-spin mx-auto dark:text-white" />
              <p className="text-xs font-bold text-[#004AAD] dark:text-white">
                Verifying Firebase cryptographic security link...
              </p>
              <p className="text-[11px] text-[#004AAD] dark:text-white">
                Contacting Firebase Authentication server (ador-tutorial-center)
              </p>
            </div>
          )}

          {/* Verification Failed */}
          {!isVerifying && verifyError && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#004AAD] shrink-0 mt-0.5 dark:text-white" />
                <div className="space-y-1">
                  <p className="font-bold">Invalid or Expired Link</p>
                  <p className="text-[11px] leading-relaxed">{verifyError}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white space-y-2">
                <p className="font-semibold text-[#004AAD] dark:text-white">Why did this happen?</p>
                <p className="text-[11px] leading-relaxed">
                  Firebase reset links are single-use and expire after a short security window. You can easily request a fresh reset email from the sign-in modal.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs cursor-pointer transition-colors shadow-xs"
              >
                Return to Sign In
              </button>
            </div>
          )}

          {/* Successfully Verified: Show Secure Password Input */}
          {!isVerifying && !verifyError && !isDone && (
            <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#004AAD] dark:text-white" />
                  <span>Email Identity Cryptographically Verified</span>
                </div>
                <p className="text-[11px] font-mono font-bold text-[#004AAD] dark:text-white">
                  {verifiedEmail}
                </p>
                <p className="text-[10px] text-[#004AAD] dark:text-white">
                  Authorized by Firebase Auth. Set your new strong password below.
                </p>
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-white dark:bg-[#004AAD] border border-[#004AAD] dark:border-white text-xs text-[#004AAD] dark:text-white flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#004AAD] shrink-0 mt-0.5 dark:text-white" />
                  <span>{submitError}</span>
                </div>
              )}

              <PasswordValidatorField
                value={newPassword}
                onChange={setNewPassword}
                label="New Strong Password"
                placeholder="New password (9-14 chars)"
                id="firebase-new-pass"
              />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#004AAD] dark:text-white">
                    Confirm New Password <span className="text-[#004AAD] dark:text-white">*</span>
                  </label>
                  {confirmPassword && (
                    <span className={`text-[10px] font-bold ${newPassword === confirmPassword ? 'text-[#004AAD] dark:text-white' : 'text-[#004AAD]'}`}>
                      {newPassword === confirmPassword ? 'Passwords match perfectly ✓' : 'Passwords do not match'}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password to confirm"
                    maxLength={14}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#004AAD] dark:border-white bg-white dark:bg-[#004AAD] text-[#004AAD] dark:text-white pr-10 focus:outline-none focus:ring-2 focus:ring-[#004AAD]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#004AAD] hover:text-[#004AAD] dark:hover:text-white dark:text-white"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl font-bold text-xs bg-[#004AAD] hover:bg-[#004AAD] text-white shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Committing to Firebase Authentication...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Update & Save Password in Firebase</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Success Completed */}
          {isDone && (
            <div className="py-6 text-center space-y-4 animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-[#004AAD] text-[#004AAD] flex items-center justify-center mx-auto shadow-2xs dark:text-white">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#004AAD] dark:text-white">
                  Password Reset Successfully!
                </h4>
                <p className="text-xs text-[#004AAD] dark:text-white max-w-xs mx-auto mt-1 leading-relaxed">
                  Your password for <strong>{verifiedEmail}</strong> has been securely updated in Firebase Authentication. You can now sign in immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-[#004AAD] hover:bg-[#004AAD] text-white font-bold text-xs shadow-xs cursor-pointer transition-colors"
              >
                Sign In Now
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
