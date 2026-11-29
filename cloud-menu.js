// Public menu overrides; bundled catalog supplies unchanged meals and images.
let cloudMenuReady = false;
let cloudMenuOverrides = new Map();
function menuKey(m) { return `${m.vendor}--${m.id}`; }
function menuPrice(n) { return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 1000; }
function applyMenuOverride(m, d) {
  if (!d || d.vendor !== m.vendor || d.mealId !== String(m.id) || !menuPrice(d.price) || typeof d.available !== 'boolean' || typeof d.description !== 'string' || d.description.length > 1000) return m;
  const groups = m.groups || [];
  if (!Array.isArray(d.options) || d.options.length !== groups.reduce((n,g)=>n+g.options.length,0) || !d.options.every(o=>o && menuPrice(o.price) && typeof o.available === 'boolean')) return m;
  let i=0;
  return {...m, price:d.price, available:d.available, description:d.description, groups:groups.map(g=>({...g,options:g.options.map(o=>({...o,...{price:d.options[i].price,available:d.options[i++].available}}))}))};
}
function startCloudMenu(db, f, onChange) {
  return f.onSnapshot(f.collection(db,'mealOverrides'), {includeMetadataChanges:true}, snap=>{
    cloudMenuOverrides = new Map(snap.docs.map(d=>[d.id,d.data()]));
    cloudMenuReady = !snap.metadata.fromCache && !snap.metadata.hasPendingWrites;
    onChange();
  }, err=>{cloudMenuReady=false;onChange();console.error('Menu sync failed',err);});
}
async function saveCloudMeal(m) {
  const {db,f}=await vendorCloud;
  if (!cloudMenuReady) throw Error('Menu is not connected. Try again online.');
  const options=(m.groups||[]).flatMap(g=>g.options.map(o=>({price:o.price,available:o.available})));
  if (!menuPrice(m.price)||!options.every(o=>menuPrice(o.price))||!m.description||m.description.length>1000) throw Error('Use prices from RM0 to RM1000 and a description of 1–1000 characters.');
  await f.setDoc(f.doc(db,'mealOverrides',menuKey(m)),{vendor:m.vendor,mealId:String(m.id),price:m.price,available:m.available,description:m.description,options});
}
