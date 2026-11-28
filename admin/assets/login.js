import { auth } from '../../firebase.js';
import { signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { isAdmin } from './access.js';
const form = document.getElementById('loginForm');
const password = document.getElementById('password');
const error = document.getElementById('loginError');
const submit = form.querySelector('[type=submit]');
const toggle = document.getElementById('togglePassword');
toggle.addEventListener('click', () => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.textContent = show ? 'Hide' : 'Show';
});
const messages = {
    'auth/invalid-credential': 'Invalid email or password. Check the user in Firebase Authentication.',
    'auth/user-not-found': 'User not found in Firebase Authentication.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/user-disabled': 'This Authentication account is disabled.',
    'auth/operation-not-allowed': 'Enable Email/Password in Firebase Authentication > Sign-in method.',
    'auth/network-request-failed': 'Network error. Check your internet connection.',
    'auth/too-many-requests': 'Too many attempts. Try again later or reset the password.',
    'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'Invalid Firebase API key. Check firebase.js against Firebase Console.',
    'auth/invalid-api-key': 'Invalid Firebase API key. Check firebase.js.',
    'auth/app-not-authorized': 'Check Firebase project API key restrictions.',
    'auth/unauthorized-domain': 'Check Firebase Authentication authorized domains.',
    'auth/configuration-not-found': 'Set up Firebase Authentication in this project.',
    'permission-denied': 'Authentication succeeded, but Firestore denied the admin document read. Publish the correct rules.',
    'unavailable': 'Firestore is unavailable. Check internet and database setup.',
    'not-found': 'Firestore database not found. Create the default Firestore database.',
    'not-admin': 'Authentication succeeded, but admin access is missing. Create admins/<Authentication UID> with enabled = true (Boolean).'
};
form.addEventListener('submit', async event => {
    event.preventDefault();
    error.textContent = '';
    submit.disabled = true;
    let stage = 'Authentication';
    try {
        const { user } = await signInWithEmailAndPassword(auth, document.getElementById('email').value.trim(), password.value);
        stage = 'Admin verification';
        if (!(await isAdmin(user))) throw Object.assign(new Error('Admin access missing'), { code: 'not-admin' });
        location.replace('dashboard.html');
    } catch (err) {
        console.error(stage, err.code, err.message);
        error.textContent = (messages[err.code] || `${stage} failed. Check Firebase setup and browser console.`) + ` [${err.code || 'unknown'}]`;
        if (auth.currentUser) await signOut(auth).catch(console.error);
    } finally {
        submit.disabled = false;
    }
});
