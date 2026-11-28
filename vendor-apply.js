const APPLICATION_KEY = 'budgetBitesVendorApplicationsV3';
const el = id => document.getElementById(id);
const normalize = s => s.trim().toLowerCase().replace(/\s+/g, ' ');
document.body.classList.toggle('dark', read('budgetBitesDark', false));
el('applicationForm').addEventListener('submit', e => {
  e.preventDefault();
  const error = el('applicationError');
  error.textContent = '';
  try {
    const data = Object.fromEntries(['business','manager','email','phone','pickup','map','category','description'].map(k => [k, el(k).value.trim()]));
    data.email = data.email.toLowerCase();
    if (!data.business || !data.manager || !data.email || !data.pickup) throw Error('Complete all required fields.');
    if (!/^01[0-9]{8,9}$/.test(data.phone)) throw Error('Enter a valid Malaysian mobile number.');
    if (data.map && new URL(data.map).protocol !== 'https:') throw Error('Use an HTTPS location link.');
    if (vendorsData.some(v => normalize(v.name) === normalize(data.business))) throw Error('This business is already listed. Use vendor registration instead.');
    const applications = read(APPLICATION_KEY, []);
    const existing = applications.find(a => normalize(a.business) === normalize(data.business) || a.email === data.email);
    if (existing) throw Error('An application for this business or email already exists in this browser.');
    const reference = 'VA-' + crypto.randomUUID().toUpperCase();
    write(APPLICATION_KEY, [...applications, {...data, reference, status:'Pending Review', createdAt:new Date().toISOString()}]);
    el('reference').textContent = reference;
    el('applicationForm').hidden = true;
    el('applicationResult').hidden = false;
    e.target.reset();
  } catch (err) { error.textContent = err.message || 'Unable to save application.'; }
});
el('another').onclick = () => { el('applicationResult').hidden = true; el('applicationForm').hidden = false; };
