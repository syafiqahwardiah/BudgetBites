// Local prototype accounts; not production authentication.
const STUDENT_KEY = 'budgetBitesStudentsV2';
const SESSION_KEY = 'budgetBitesStudentSession';
const REMEMBER_EMAIL_KEY = 'budgetBitesRememberEmail';
let authReturn = 'homePage', registering = false;
function currentStudent() {
  return read(STUDENT_KEY, []).find(u => u.id === sessionStorage.getItem(SESSION_KEY)) || null;
}
function studentCartKey() { return CART_KEY + ':' + (currentStudent()?.id || 'guest'); }
async function passwordHash(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt:encoder.encode(salt), iterations:100000, hash:'SHA-256'}, key, 256);
  return Array.from(new Uint8Array(bits), b=>b.toString(16).padStart(2,'0')).join('');
}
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
  const error = document.getElementById('authError'), button = document.getElementById('authSubmit');
  error.textContent = ''; button.disabled = true;
  try {
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    const password = document.getElementById('authPassword').value;
    const users = read(STUDENT_KEY, []);
    let user = users.find(u => u.email === email);
    if (registering) {
      const name = document.getElementById('regName').value.trim(), phone = document.getElementById('regPhone').value.replace(/[\s-]/g,'');
      if (!name || !/^01[0-9]{8,9}$/.test(phone)) throw Error('Enter your name and a valid Malaysian mobile number.');
      if (user) throw Error('This email is already registered. Please log in.');
      const salt = crypto.randomUUID();
      user = {id:crypto.randomUUID(), name, phone, email, salt, hash:await passwordHash(password,salt)};
      const latest = read(STUDENT_KEY, []);
      if (latest.some(u=>u.email===email)) throw Error('This email is already registered.');
      write(STUDENT_KEY,[...latest,user]);
    } else if (!user || user.hash !== await passwordHash(password,user.salt)) throw Error('Incorrect email or password.');
    const guest = read(CART_KEY+':guest', []);
    sessionStorage.setItem(SESSION_KEY,user.id);
    localStorage.setItem(REMEMBER_EMAIL_KEY, user.email);
    cart = read(studentCartKey(), []);
    for (const item of guest) { const existing = cart.find(m=>(m.lineKey||m.id)===(item.lineKey||item.id)); if(existing) existing.quantity=Math.min(20,existing.quantity+item.quantity); else cart.push(item); }
    write(CART_KEY+':guest', []); saveCart();
    e.target.reset(); registering=false; authMode();
    const destination=authReturn; authReturn='homePage'; showPage(destination); toast('Welcome, '+user.name+'!');
  } catch(err) { error.textContent = err.message || 'Unable to sign in. Use Live Server or HTTPS.'; }
  finally { button.disabled=false; }
};

authMode();