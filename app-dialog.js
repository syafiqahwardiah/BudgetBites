// Shared, mobile-friendly confirmation dialog. No browser prompt required.
function appDialog({title, message, action='Confirm', danger=false, reasons=false}) {
  if (document.querySelector('#appActionDialog')) return Promise.resolve(null);
  return new Promise(resolve => {
    const d=document.createElement('dialog');
    d.id='appActionDialog'; d.className='app-action-dialog';
    d.setAttribute('aria-labelledby','appActionTitle');
    d.innerHTML=`<form><h2 id="appActionTitle"></h2><p class="app-message"></p>${reasons?'<label for="rejectReason">Reason for rejection</label><select id="rejectReason" required><option value="">Select a reason</option><option>Meal sold out</option><option>Ingredients unavailable</option><option>Vendor closing soon</option><option>Unable to fulfil order</option><option>Other</option></select><label id="otherLabel" for="otherReason" hidden>Other reason</label><textarea id="otherReason" hidden maxlength="300" rows="3"></textarea><p class="danger" role="alert" id="reasonError"></p>':''}<div class="app-dialog-actions"><button type="button" class="app-cancel">Cancel</button><button type="submit" class="${danger?'app-danger':'primary'}"></button></div></form>`;
    d.querySelector('h2').textContent=title; d.querySelector('.app-message').textContent=message;
    d.querySelector('[type=submit]').textContent=action;
    let result=null;
    d.querySelector('.app-cancel').onclick=()=>d.close();
    if(reasons){const select=d.querySelector('select'), other=d.querySelector('textarea'); select.onchange=()=>{other.hidden=d.querySelector('#otherLabel').hidden=select.value!=='Other';other.required=select.value==='Other';};}
    d.querySelector('form').onsubmit=e=>{e.preventDefault(); if(reasons){const s=d.querySelector('select').value; result=s==='Other'?d.querySelector('textarea').value.trim():s;if(!result){d.querySelector('#reasonError').textContent='Please enter a reason.';return;}}else result=true;d.close();};
    d.addEventListener('close',()=>{d.remove();resolve(result);},{once:true});
    document.body.append(d); d.showModal();
  });
}
