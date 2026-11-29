// Canonical JSON for Firestore cart maps: key order is irrelevant, array order is not.
function cartFingerprint(value) {
  return JSON.stringify(value, (_key, v) => {
    if (v === null || typeof v !== 'object' || Array.isArray(v)) return v;
    return Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]]));
  });
}
// Account-scoped cart and budget. Transactions reject stale cart edits.
let cartReady=false, budgetReady=false, cartBusy=false, cartScope='', cartStop=[], cloudCart=[], cloudLimit=15;
function stopCartSync(){cartStop.forEach(fn=>fn());cartStop=[];cartScope='';cartReady=budgetReady=false;cloudCart=[];cloudLimit=15;}
function cartStatus(){if($('cartSyncStatus'))$('cartSyncStatus').textContent=currentStudent()?(cartReady&&!cartBusy?'Cloud cart connected.':'Cart syncing or offline; edits disabled.'):'Guest cart is stored on this device.';}
function syncCartView(){if(!currentStudent())return;cart=structuredClone(cloudCart);write(studentCartKey(),cart);updateCartCount();cartStatus();if(page==='cartPage')displayCart();if(page==='budgetPage')displayBudget();if(page==='homePage')renderHomeBudget();}
async function startCartSync(mergeGuest=false){
 stopCartSync();const u=currentStudent();if(!u)return;const {db,f}=cloud;const uid=u.id;cartScope=uid;
 const cr=f.doc(db,'carts',uid), br=f.doc(db,'budgets',uid);
 const guest=mergeGuest?read(CART_KEY+':guest',[]):[];
 try{if(guest.length) {await f.runTransaction(db,async tx=>{const s=await tx.get(cr);const items=s.exists()?s.data().items:[];for(const m of guest){const x=items.find(i=>(i.lineKey||i.id)===(m.lineKey||m.id));if(x)x.quantity=Math.min(20,x.quantity+m.quantity);else items.push(m);}if(items.length>100)throw Error('Cart limit reached.');tx.set(cr,{items});});write(CART_KEY+':guest',[]);}}catch{toast('Guest cart could not merge; it remains on this device.');}
 if(cartScope!==uid)return;
 cartStop.push(f.onSnapshot(cr,{includeMetadataChanges:true},s=>{if(cartScope!==uid)return;cloudCart=s.exists()?s.data().items:[];cartReady=!s.metadata.fromCache&&!s.metadata.hasPendingWrites;syncCartView();},()=>{cartReady=false;syncCartView();}));
 cartStop.push(f.onSnapshot(br,{includeMetadataChanges:true},s=>{if(cartScope!==uid)return;cloudLimit=s.exists()?s.data().limit:15;budgetReady=!s.metadata.fromCache&&!s.metadata.hasPendingWrites;if(page==='budgetPage')displayBudget();if(page==='homePage')renderHomeBudget();},()=>{budgetReady=false;if(page==='budgetPage')displayBudget();}));
}
function canEditCart(){if(!currentStudent())return true;if(cartReady&&!cartBusy&&!submittingOrder&&navigator.onLine)return true;toast('Wait for cloud cart synchronization.');return false;}
async function persistCloudCart(next){const uid=currentStudent().id, before=cartFingerprint(cloudCart);cartBusy=true;cartStatus();try{const {db,f}=cloud;await f.runTransaction(db,async tx=>{const ref=f.doc(db,'carts',uid),s=await tx.get(ref);if(cartFingerprint(s.exists()?s.data().items:[])!==before)throw Error('Cart changed on another device. Try again.');tx.set(ref,{items:next});});if(cartScope===uid)cloudCart=next;return true;}catch(e){toast(e.message||'Cart update failed.');return false;}finally{cartBusy=false;if(cartScope===uid)syncCartView();}}
