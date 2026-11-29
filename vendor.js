const $ = id => document.getElementById(id);
const vendors = vendorsData.map(v => v.name);
const select = $('vendorName');
vendors.forEach(v => select.add(new Option(v,v)));
document.body.classList.toggle('dark', read('budgetBitesDark', false));
let registering = false;
function vendorMode() {
  $('vendorTitle').textContent = registering ? 'Create Vendor Account' : 'Welcome back!';
  $('vendorIntro').textContent = registering ? 'Apply for verified access to your campus vendor.' : 'Sign in to manage meals and pickup orders.';
  $('vendorRegisterFields').hidden = $('vendorConfirmFields').hidden = $('vendorSelectFields').hidden = !registering;
  for (const id of ['managerName','vendorPhone','vendorConfirm','vendorName']) $(id).required = registering;
  $('vendorPassword').autocomplete = registering ? 'new-password' : 'current-password';
  $('vendorSubmit').textContent = registering ? 'Submit application' : 'Sign In';
  $('vendorSwitch').textContent = registering ? 'Already registered? Sign In' : 'Create Vendor Account';
  $('vendorReset').hidden = registering;
  $('vendorPassword').value = $('vendorConfirm').value = '';
  $('loginError').textContent = '';
}
$('vendorSwitch').onclick = () => { registering = !registering; vendorMode(); };
$('loginForm').onsubmit = async e => {
  e.preventDefault();
  const error=$('loginError'), button=$('vendorSubmit');
  error.textContent=''; button.disabled=$('vendorSwitch').disabled=true;
  try {
    const {auth,db,a,f}=await vendorCloud;
    const email=$('vendorEmail').value.trim().toLowerCase(), password=$('vendorPassword').value;
    if (registering) {
      const business=select.value, manager=$('managerName').value.trim(), phone=$('vendorPhone').value.trim();
      if (!vendors.includes(business)||!manager||manager.length>100||!/^01[0-9]{8,9}$/.test(phone)) throw Error('Enter valid vendor, manager and Malaysian mobile number.');
      if(password.length<8||password!==$('vendorConfirm').value) throw Error('Use at least 8 characters and matching passwords.');
      await submitVendorApplication(email,password,{business,manager,phone,kind:'existing',pickup:'',map:'',category:'',description:''});
      registering=false; vendorMode(); error.textContent='Application submitted. Await administrator approval before signing in.';
    } else {
      await a.signInWithEmailAndPassword(auth,email,password);
      const snap=await f.getDocFromServer(f.doc(db,'vendorApplications',auth.currentUser.uid));
      if (!snap.exists()) throw Error('No vendor application found for this account.');
      if(snap.data().status!=='Approved') throw Error('Application status: '+snap.data().status+'. '+(snap.data().reviewReason||'Dashboard access is unavailable.'));
      if(!await currentVendor()) throw Error('Vendor assignment is not active. Contact the administrator.');
      location.href='dashboard.html';
    }
  } catch(err) {await vendorLogout().catch(()=>{});error.textContent=err.code==='auth/email-already-in-use'?'Email already registered. Use a separate vendor email.':err.code?.startsWith('auth/')?'Unable to authenticate. Check your details and connection.':err.message;}
  finally {button.disabled=$('vendorSwitch').disabled=false;}
};
$('vendorReset').onclick=async()=>{const error=$('loginError');if(!$('vendorEmail').value||!$('vendorEmail').checkValidity()){error.textContent='Enter your registered email first.';return;}try{const {auth,a}=await vendorCloud;await a.sendPasswordResetEmail(auth,$('vendorEmail').value.trim());error.textContent='If an account exists, check your email for a reset link.';}catch{error.textContent='Unable to request reset. Try again.';}};
vendorMode();
