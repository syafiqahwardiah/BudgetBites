import {app} from './firebase-config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import * as a from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import * as f from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const adminApp=initializeApp(app.options,'admin');
export const auth=a.getAuth(adminApp), db=f.getFirestore(adminApp);
export {a,f};
export async function authorized(){await auth.authStateReady();return !!auth.currentUser && (await f.getDocFromServer(f.doc(db,'admins',auth.currentUser.uid))).data()?.active===true;}
const form=document.getElementById('login');
if(form) form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button');b.disabled=true;try{await a.signInWithEmailAndPassword(auth,document.getElementById('email').value.trim(),document.getElementById('password').value);if(!await authorized())throw Error('Not authorized');location.replace('admin-dashboard.html');}catch{await a.signOut(auth).catch(()=>{});document.getElementById('message').textContent='Sign-in failed. Check credentials, administrator authorization and connection.';}finally{b.disabled=false;}};
