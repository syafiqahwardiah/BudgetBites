// Firebase student authentication; student profiles are stored in Firestore.
const REMEMBER_EMAIL_KEY = 'budgetBitesRememberEmail';
let authReturn = 'homePage', registering = false, student = null;
function currentStudent() { return student; }
function studentCartKey() { return CART_KEY + ':' + (student?.id || 'guest'); }
let cloud;
const authReady = (async () => {
  const {auth, db} = await import('./firebase-config.js');
  const a = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js');
  const f = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js');
  cloud = {auth, db, a, f};
  await auth.authStateReady();
  if (auth.currentUser) await loadCloudStudent(auth.currentUser);
  cart = []; updateCartCount(); if(student) await startCartSync(); else {cart=read(studentCartKey(),[]);updateCartCount();} showPage(page);
  a.onAuthStateChanged(auth,u=>{if(student && u?.uid!==student.id){student=null;clearOrders();stopCartSync();cart=read(studentCartKey(),[]);updateCartCount();showPage("homePage");}});
})().catch(() => { document.getElementById('authError').textContent = 'Cloud connection unavailable. Check your internet and Firestore rules.'; });
async function loadCloudStudent(user) {
  const {db,f} = cloud;
  const snap = await f.getDoc(f.doc(db,'users',user.uid));
  if (!snap.exists() || snap.data().role !== 'student') throw Error('Student profile unavailable. Complete registration or contact support.');
  student = {...snap.data(), id:user.uid, email:user.email};
}
async function saveCloudProfile(name,phone) {
  const {db,f} = cloud;
  await f.updateDoc(f.doc(db,'users',student.id),{name,phone});
  student = {...student,name,phone};
}
async function logoutCloudStudent() { await cloud.a.signOut(cloud.auth); student=null; }
function authMode() {
    const emailInput = document.getElementById('authEmail');

  emailInput.value = registering
      ? ''
      : localStorage.getItem(REMEMBER_EMAIL_KEY) || '';

  document.getElementById('authPassword').setAttribute(
      'autocomplete',
      registering ? 'new-password' : 'current-password'
  );
  document.getElementById('registerFields').hidden = !registering;
  document.getElementById('regName').required = registering;
  document.getElementById('regPhone').required = registering;
  document.getElementById('authTitle').textContent = registering ? 'Create student account' : 'Log in';
  document.getElementById('authSubmit').textContent = registering ? 'Register' : 'Log in';
  document.getElementById('authSwitch').textContent = registering ? 'Already registered? Log in' : 'Create an account';
  document.getElementById('authError').textContent = '';
}
document.getElementById('authSwitch').onclick = () => { registering = !registering; authMode(); };

document.getElementById('authForm').onsubmit = async e => {
  e.preventDefault();
  const error=document.getElementById('authError'), button=document.getElementById('authSubmit');
  error.textContent=''; button.disabled=true;
  try {
    await authReady; if (!cloud) throw Error('Cloud connection unavailable.');
    const {auth,db,a,f}=cloud;
    const email=document.getElementById('authEmail').value.trim().toLowerCase(), password=document.getElementById('authPassword').value;
    if (registering) {
      const name=document.getElementById('regName').value.trim(), phone=document.getElementById('regPhone').value.replace(/[\s-]/g,'');
      if (!name || name.length>80 || !/^01[0-9]{8,9}$/.test(phone)) throw Error('Enter your name and a valid Malaysian mobile number.');
      const credential=await a.createUserWithEmailAndPassword(auth,email,password);
      try { await f.setDoc(f.doc(db,'users',credential.user.uid),{name,phone,email,role:'student'}); }
      catch(err) { try { await a.deleteUser(credential.user); } catch {} throw Error('Profile creation failed. Check Firestore rules; if the email remains registered, contact support.'); }
    } else { await a.signInWithEmailAndPassword(auth,email,password); }
    await loadCloudStudent(auth.currentUser);
    localStorage.setItem(REMEMBER_EMAIL_KEY,email);
    cart=[];updateCartCount();await startCartSync(true);e.target.reset();registering=false;authMode();
    const destination=authReturn;authReturn='homePage';showPage(destination);toast('Welcome, '+student.name+'!');
  } catch(err) { if(cloud && !student) await cloud.a.signOut(cloud.auth).catch(()=>{}); error.textContent=err.code==='auth/email-already-in-use'?'Email already registered. Please log in.':err.code?.startsWith('auth/')?'Unable to sign in or register. Check your details and connection.':err.message; }
  finally {button.disabled=false;}
};
document.getElementById('resetPassword').onclick=async()=>{
  const error=document.getElementById('authError'), email=document.getElementById('authEmail').value.trim();
  if(!email || !document.getElementById('authEmail').checkValidity()){error.textContent='Enter your registered email first.';return;}
  try {await authReady;await cloud.a.sendPasswordResetEmail(cloud.auth,email);error.textContent='If an account exists, check your email for a reset link.';}catch{error.textContent='Unable to request reset. Check your connection and try again.';}
};
authMode();
