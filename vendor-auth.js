// Separate vendor Firebase session, so student login is not replaced.
const vendorCloud = (async () => {
  const {app} = await import('./firebase-config.js');
  const a = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js');
  const f = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js');
  const {initializeApp} = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js');
  const vendorApp = initializeApp(app.options, 'vendor');
  const auth = a.getAuth(vendorApp), db = f.getFirestore(vendorApp);
  await auth.authStateReady();
  return {auth,db,a,f};
})();
async function currentVendor() {
  const {auth,db,f} = await vendorCloud;
  if (!auth.currentUser) return null;
  const snap = await f.getDocFromServer(f.doc(db,'vendorApplications',auth.currentUser.uid));
  const data = snap.data();
  if (!data || data.status !== 'Approved' || !vendorsData.some(v=>v.name===data.assignedVendor)) return null;
  const assignment = await f.getDocFromServer(f.doc(db,'vendorOwners',data.assignedVendor));
  if (assignment.data()?.uid !== auth.currentUser.uid) return null;
  return {id:auth.currentUser.uid,name:data.assignedVendor};
}
async function vendorLogout() { const {auth,a}=await vendorCloud; await a.signOut(auth); }
async function submitVendorApplication(email,password,data) {
  const {auth,db,a,f}=await vendorCloud;
  const credential=await a.createUserWithEmailAndPassword(auth,email,password);
  try { await f.setDoc(f.doc(db,'vendorApplications',credential.user.uid),{...data,email:credential.user.email,status:'Pending Review',createdAt:f.serverTimestamp()}); }
  catch(e) { try {await a.deleteUser(credential.user);} catch {} throw Error('Application could not be saved. Contact support if email is already registered.'); }
  finally {await a.signOut(auth);}
  return credential.user.uid;
}
