const el = id => document.getElementById(id);
const normalize = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
document.body.classList.toggle('dark', read('budgetBitesDark', false));
el('applicationForm').addEventListener('submit', async e => {
  e.preventDefault();
  const error = el('applicationError');
  error.textContent = ''; const button=e.target.querySelector('button[type=submit]'); button.disabled=true;
  try {
    const data = Object.fromEntries(['business','manager','email','phone','pickup','map','category','description'].map(k => [k, el(k).value.trim()]));
    data.email = data.email.toLowerCase();
    if (!data.business || !data.manager || !data.email || !data.pickup) throw Error('Complete all required fields.');
    if (!/^01[0-9]{8,9}$/.test(data.phone)) throw Error('Enter a valid Malaysian mobile number.');
    if (data.map && new URL(data.map).protocol !== 'https:') throw Error('Use an HTTPS location link.');
    if (vendorsData.some(v => normalize(v.name) === normalize(data.business))) throw Error('This business is already listed. Use vendor registration instead.');
    const password=el('applicationPassword').value;
    if(password.length<8||password!==el('applicationConfirm').value) throw Error('Use matching passwords of at least 8 characters.');
    const reference=await submitVendorApplication(data.email,password,{...data,kind:'new'});
    el('reference').textContent = reference;
    el('applicationForm').hidden = true;
    el('applicationResult').hidden = false;
    e.target.reset();
  } catch (err) { error.textContent = err.message || 'Unable to save application.'; } finally {button.disabled=false;}
});
el('another').onclick = () => { el('applicationResult').hidden = true; el('applicationForm').hidden = false; };
