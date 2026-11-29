// Each vendor receives a separate document; no other vendor's items are exposed.
let cloudOrders = [], stopOrders = null, orderScope = '', ordersReady = false;
function watchOrders(db,f,field,value,onChange) {
  stopOrders?.(); cloudOrders=[]; ordersReady=false; orderScope=value;
  onChange();
  stopOrders=f.onSnapshot(f.query(f.collection(db,'orders'),f.where(field,'==',value)),{includeMetadataChanges:true},s=>{
    if(orderScope!==value)return;
    cloudOrders=s.docs.filter(x=>!x.metadata.hasPendingWrites).map(x=>{const d=x.data();return {...d,statusHistory:Object.fromEntries(Object.entries(d.statusHistory||{}).map(([k,v])=>[k,v.toDate().toISOString()])),id:x.id,createdAt:d.createdAt?.toDate()?.toISOString()||'',date:d.createdAt?.toDate()?.toLocaleDateString()||'',vendorStatuses:{[d.vendor]:d.status},vendorUpdatedAt:{[d.vendor]:d.updatedAt?.toDate()?.toISOString()||''},rejectionReasons:{[d.vendor]:d.reason}};}).sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
    ordersReady=!s.metadata.fromCache&&!s.metadata.hasPendingWrites;onChange();
  },()=>{cloudOrders=[];ordersReady=false;onChange();});
}
function clearOrders(){stopOrders?.();stopOrders=null;orderScope='';cloudOrders=[];ordersReady=false;}
async function submitCloudOrders(student,customer,phone,pickup,selected){
  const {db,f,auth}=cloud;
  if(auth.currentUser?.uid!==student.id||!ordersReady||!navigator.onLine)throw Error('Connect to cloud orders before checkout.');
  if(selected.length>7)throw Error('Select at most 7 meal configurations per checkout.');
  const ids=[], writes=[]; const expected=cartFingerprint(cloudCart), remaining=structuredClone(cloudCart.filter(m=>m.selected===false));
  for(const vendor of new Set(selected.map(m=>m.vendor))){
    const items=selected.filter(m=>m.vendor===vendor).map(m=>({id:String(m.id),vendor,name:defaultMeals.find(x=>String(x.id)===String(m.id)).name,image:m.image,location:m.location,price:m.price,quantity:m.quantity,note:m.note||'',choices:m.choices||{}}));
    if(items.some(m=>m.note.length>500))throw Error("Meal notes must be at most 500 characters.");
    if(items.length>3)throw Error('Maximum 3 different meal selections per vendor per checkout.');
    const ref=f.doc(f.collection(db,'orders'));ids.push(ref.id);
    writes.push([ref,{studentId:student.id,vendor,customer,phone,pickup,items,total:Math.round(items.reduce((n,m)=>n+m.price*m.quantity,0)*100)/100,status:'Pending',reason:'',createdAt:f.serverTimestamp(),updatedAt:f.serverTimestamp()}]);
  }
  await f.runTransaction(db,async tx=>{const ref=f.doc(db,"carts",student.id),snap=await tx.get(ref);if(cartFingerprint(snap.exists()?snap.data().items:[])!==expected)throw Error("Cart changed. Review again.");for(const [r,d] of writes)tx.set(r,d);tx.set(ref,{items:remaining});});return ids;
}
async function changeCloudOrder(id,status,reason){
  const {db,f}=await vendorCloud;
  if(!ordersReady||!navigator.onLine)throw Error('Connect to cloud orders first.');
  await f.runTransaction(db,async tx=>{const ref=f.doc(db,'orders',id),s=await tx.get(ref);if(!s.exists()||!nextStatuses(s.data().status).includes(status))throw Error('Order status has changed.');const old=s.data();const history={...(old.statusHistory||{})};if(old.status!=='Pending'&&!history[old.status])history[old.status]=old.updatedAt;history[status]=f.serverTimestamp();tx.update(ref,{status,reason:status==='Rejected'?reason:'',updatedAt:f.serverTimestamp(),statusHistory:history});});
}
