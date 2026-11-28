// Browser-local prototype authentication, not a server-side security boundary.
const VENDOR_ACCOUNTS_KEY = 'budgetBitesVendorAccountsV3';
const VENDOR_SESSION_KEY = 'loggedInVendor';
function vendorAccounts() { return read(VENDOR_ACCOUNTS_KEY, []); }
function currentVendor() {
  try {
    const session = JSON.parse(sessionStorage.getItem(VENDOR_SESSION_KEY) || 'null');
    return session?.id ? vendorAccounts().find(a => a.id === session.id && a.name === session.name) || null : null;
  } catch { return null; }
}
async function vendorHash(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt:encoder.encode(salt), iterations:100000, hash:'SHA-256'}, key, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2,'0')).join('');
}
