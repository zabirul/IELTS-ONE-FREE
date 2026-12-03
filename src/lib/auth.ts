import firebaseConfig from '../../firebase-applet-config.json';

export interface AuthErrorInfo {
  code: string;
  message: string;
  stage: 'auth' | 'profile_creation' | 'validation' | 'unknown';
  technicalDetails?: string;
  isFirebaseConsoleActionRequired?: boolean;
  actionType?: 'enable_email_provider' | 'authorize_domain' | 'switch_to_login' | 'allow_popups' | 'none';
  consoleUrl?: string;
}

/**
 * Parses and formats Firebase Authentication and Firestore errors into structured, user-friendly
 * diagnostic information while preserving exact error codes and logging details for developers.
 */
export function parseAuthError(error: any): AuthErrorInfo {
  const code: string = (typeof error === 'string' ? error : error?.code || '').trim();
  const rawMsg: string = (error?.message || (typeof error === 'string' ? error : '')).toString();
  const stage: 'auth' | 'profile_creation' | 'validation' | 'unknown' =
    error?.stage ||
    (rawMsg.includes('operationType') || rawMsg.includes('permission-denied')
      ? 'profile_creation'
      : code.startsWith('auth/')
      ? 'auth'
      : 'unknown');

  // Safe developer logging (never logs passwords or tokens)
  console.error('[IELTS ONE Auth Diagnostic]', {
    stage,
    code: code || 'no_code',
    rawMessage: rawMsg,
    timestamp: new Date().toISOString(),
  });

  // Stage 1: Handle profile creation / Firestore database errors specifically
  if (stage === 'profile_creation' || (rawMsg.startsWith('{') && rawMsg.includes('operationType'))) {
    try {
      const parsed = JSON.parse(rawMsg);
      if (
        parsed.error?.includes('permission-denied') ||
        parsed.error?.includes('Missing or insufficient permissions')
      ) {
        return {
          code: 'firestore/permission-denied',
          stage: 'profile_creation',
          message:
            'Account was authenticated, but database permissions denied initializing your study profile in Firestore. Please verify Firestore rules.',
          technicalDetails: `Firestore write denied at: ${parsed.path || 'users/profile'}`,
          actionType: 'none',
        };
      }
      return {
        code: 'firestore/operation-failed',
        stage: 'profile_creation',
        message: `Account authenticated, but database setup failed: ${parsed.error}`,
        technicalDetails: `Operation: ${parsed.operationType} at path ${parsed.path}`,
        actionType: 'none',
      };
    } catch {
      return {
        code: code || 'firestore/error',
        stage: 'profile_creation',
        message:
          'Account created in Firebase Auth, but failed to save profile in Firestore. You can sign in to complete onboarding.',
        technicalDetails: rawMsg,
        actionType: 'none',
      };
    }
  }

  const projectId = firebaseConfig?.projectId || 'your-project';
  const consoleAuthUrl = `https://console.firebase.google.com/project/${projectId}/authentication/providers`;
  const consoleDomainUrl = `https://console.firebase.google.com/project/${projectId}/authentication/settings`;

  // Stage 2: Handle specific Firebase Authentication codes
  switch (code) {
    case 'auth/operation-not-allowed':
      return {
        code,
        stage: 'auth',
        message:
          'Email/Password registration is currently disabled in your Firebase project. Manual configuration is required in the Firebase Console.',
        technicalDetails:
          'Firebase Authentication returned "auth/operation-not-allowed" because the Email/Password sign-in provider is not toggled on.',
        isFirebaseConsoleActionRequired: true,
        actionType: 'enable_email_provider',
        consoleUrl: consoleAuthUrl,
      };

    case 'auth/unauthorized-domain': {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
      return {
        code,
        stage: 'auth',
        message: `This web domain (${currentHost}) is not authorized for OAuth in Firebase. Manual configuration is required in the Firebase Console.`,
        technicalDetails: `Domain "${currentHost}" must be added to Authentication > Settings > Authorized domains.`,
        isFirebaseConsoleActionRequired: true,
        actionType: 'authorize_domain',
        consoleUrl: consoleDomainUrl,
      };
    }

    case 'auth/email-already-in-use':
      return {
        code,
        stage: 'auth',
        message: 'This email address is already registered in IELTS ONE. Please sign in instead.',
        technicalDetails: 'Firebase Authentication rejected registration: email already exists.',
        actionType: 'switch_to_login',
      };

    case 'auth/weak-password':
      return {
        code,
        stage: 'auth',
        message: 'Password is too weak. Please use at least 6 characters with a combination of letters and numbers.',
        technicalDetails: 'Firebase Authentication rejected password: minimum security requirements not met.',
        actionType: 'none',
      };

    case 'auth/invalid-email':
      return {
        code,
        stage: 'auth',
        message: 'The email address format is invalid. Please verify and try again.',
        technicalDetails: 'Firebase Authentication rejected email syntax.',
        actionType: 'none',
      };

    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return {
        code,
        stage: 'auth',
        message: 'Invalid email or password. Please verify your credentials and try again.',
        technicalDetails: 'Authentication failed: credentials do not match.',
        actionType: 'none',
      };

    case 'auth/popup-blocked':
      return {
        code,
        stage: 'auth',
        message: 'Google Sign-In popup was blocked by your browser. Please allow popups for this site.',
        technicalDetails: 'Window popup was prevented by browser settings.',
        actionType: 'allow_popups',
      };

    case 'auth/cancelled-popup-request':
      return {
        code,
        stage: 'auth',
        message: 'Another sign-in popup is already open. Please complete or close the existing window.',
        technicalDetails: 'Concurrent popup request was cancelled.',
        actionType: 'none',
      };

    case 'auth/popup-closed-by-user':
      return {
        code,
        stage: 'auth',
        message: 'The Google sign-in window was closed before completing authentication.',
        technicalDetails: 'User closed popup before auth token was issued.',
        actionType: 'none',
      };

    case 'auth/user-disabled':
      return {
        code,
        stage: 'auth',
        message: 'This account has been disabled. Please contact platform support.',
        technicalDetails: 'User account disabled by administrator.',
        actionType: 'none',
      };

    case 'auth/too-many-requests':
      return {
        code,
        stage: 'auth',
        message: 'Too many unsuccessful attempts. Access has been temporarily restricted for security.',
        technicalDetails: 'Rate limited by Firebase Authentication.',
        actionType: 'none',
      };

    case 'auth/network-request-failed':
      return {
        code,
        stage: 'auth',
        message: 'Network request failed. Please check your internet connection.',
        technicalDetails: 'Failed to establish connection to Firebase servers.',
        actionType: 'none',
      };

    case 'auth/account-exists-with-different-credential':
      return {
        code,
        stage: 'auth',
        message: 'An account already exists with this email address under a different sign-in method.',
        technicalDetails: 'Account conflict across providers.',
        actionType: 'none',
      };

    case 'auth/requires-recent-login':
      return {
        code,
        stage: 'auth',
        message: 'This action requires recent authentication. Please sign in again to proceed.',
        technicalDetails: 'Session token stale for sensitive operation.',
        actionType: 'none',
      };

    default: {
      const cleanMsg = rawMsg
        .replace(/^Firebase:\s*/i, '')
        .replace(/\(auth\/[a-z-]+\)\.?/i, '')
        .trim();
      return {
        code: code || 'auth/unknown',
        stage,
        message: cleanMsg && cleanMsg.length > 5 ? cleanMsg : 'Registration could not be completed. Please check your details.',
        technicalDetails: rawMsg || 'No additional technical details provided.',
        actionType: 'none',
      };
    }
  }
}

/**
 * Returns user-facing error message string.
 */
export function getAuthErrorMessage(error: any): string {
  return parseAuthError(error).message;
}
