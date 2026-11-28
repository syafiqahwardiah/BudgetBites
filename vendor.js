const $ = id => document.getElementById(id);
const vendors = vendorsData.map(v => v.name);
const select = $('vendorName');
vendors.forEach(v => select.add(new Option(v,v)));
document.body.classList.toggle('dark', read('budgetBitesDark', false));
let registering = false;
function vendorMode() {
  $('vendorTitle').textContent = registering ? 'Create Vendor Account' : 'Welcome back!';
  $('vendorIntro').textContent = registering ? 'Register your campus vendor for this prototype.' : 'Sign in to manage meals and pickup orders.';
  $('vendorRegisterFields').hidden = $('vendorConfirmFields').hidden = !registering;
  for (const id of ['managerName','vendorEmail','vendorPhone','vendorConfirm']) $(id).required = registering;
  $('vendorPassword').autocomplete = registering ? 'new-password' : 'current-password';
  $('vendorSubmit').textContent = registering ? 'Register' : 'Sign In';
  $('vendorSwitch').textContent = registering ? 'Already registered? Sign In' : 'Create Vendor Account';
  $('vendorPassword').value = $('vendorConfirm').value = '';
  $('loginError').textContent = '';
}
$('vendorSwitch').onclick = () => { registering = !registering; vendorMode(); };
$('loginForm').onsubmit = async e => {
  e.preventDefault();
  const error = $('loginError'), button = $('vendorSubmit');
  error.textContent = ''; button.disabled = $('vendorSwitch').disabled = true;
  try {
    const name = select.value, password = $('vendorPassword').value;
    if (!vendors.includes(name)) throw Error('Choose a valid vendor.');
    if (password.length < 8) throw Error('Use at least 8 characters.');
    let account = vendorAccounts().find(a => a.name === name);
    if (registering) {
      if (account) throw Error('This vendor already has an account. Please sign in.');
      const manager = $('managerName').value.trim(), email = $('vendorEmail').value.trim().toLowerCase(), phone = $('vendorPhone').value.trim();
      if (!manager || !email || !/^01[0-9]{8,9}$/.test(phone)) throw Error('Enter your name, email and valid Malaysian mobile number.');
      if (password !== $('vendorConfirm').value) throw Error('Passwords do not match.');
      const salt = crypto.randomUUID();
      const hash = await vendorHash(password, salt);
      const accounts = vendorAccounts();
      if (accounts.some(a => a.name === name)) throw Error('This vendor already has an account.');
      if (accounts.some(a => a.email === email)) throw Error('This email is already registered.');
      account = {id:crypto.randomUUID(), name, manager, email, phone, salt, hash};
      write(VENDOR_ACCOUNTS_KEY, [...accounts, account]);
    } else {
      if (!account || await vendorHash(password, account.salt) !== account.hash) throw Error('Incorrect vendor or password. Register first if needed.');
    }
    sessionStorage.setItem(VENDOR_SESSION_KEY, JSON.stringify({id:account.id,name:account.name}));
    location.href = 'dashboard.html';
  } catch (err) { error.textContent = err.message || 'Unable to sign in.'; }
  finally { button.disabled = $('vendorSwitch').disabled = false; }
};
vendorMode();
