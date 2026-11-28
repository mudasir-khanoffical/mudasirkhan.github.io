import { db } from '../../firebase.js';
import { doc, getDocFromServer } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export async function isAdmin(user) {
    if (!user) return false;
    const snapshot = await getDocFromServer(doc(db, 'admins', user.uid));
    return snapshot.exists() && snapshot.data().enabled === true;
}
