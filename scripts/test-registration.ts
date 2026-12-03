import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, deleteUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { getAuthErrorMessage } from '../src/lib/auth';

async function testRegistration() {
  console.log('--- Checking Firebase Applet Config ---');
  console.log('Project ID:', firebaseConfig.projectId);
  console.log('Auth Domain:', firebaseConfig.authDomain);
  console.log('Firestore DB ID:', firebaseConfig.firestoreDatabaseId);

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

  const testEmail = `test-ielts-${Date.now()}@example.com`;
  const testPassword = 'Password123!';

  console.log(`\n--- Attempting createUserWithEmailAndPassword for ${testEmail} ---`);
  try {
    const cred = await createUserWithEmailAndPassword(auth, testEmail, testPassword);
    console.log('SUCCESS: User created successfully!');
    console.log('User UID:', cred.user.uid);
    console.log('User email:', cred.user.email);

    console.log('\n--- Attempting Firestore Profile Creation ---');
    const userDocRef = doc(db, 'users', cred.user.uid);
    await setDoc(userDocRef, {
      uid: cred.user.uid,
      displayName: 'Test Candidate',
      email: cred.user.email,
      photoURL: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      emailVerified: cred.user.emailVerified,
      accountStatus: 'active',
      onboardingCompleted: false,
      role: 'student',
    });
    console.log('SUCCESS: Root user profile created in Firestore!');

    const snap = await getDoc(userDocRef);
    console.log('Profile exists in Firestore:', snap.exists(), snap.data());

    // Clean up test user
    await deleteUser(cred.user);
    console.log('Test user cleaned up.');
  } catch (err: any) {
    console.log('CAUGHT REGISTRATION ERROR:');
    console.log('Error Code:', err.code);
    console.log('Error Message:', err.message);
    console.log('Mapped UI Message:', getAuthErrorMessage(err));
  }
  process.exit(0);
}

testRegistration().catch((e) => {
  console.error(e);
  process.exit(1);
});
