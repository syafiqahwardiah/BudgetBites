// Require a fresh server-approved assignment before showing local demo data.
(async()=>{try{const vendor=await currentVendor();if(!vendor)throw Error('Access unavailable');initDashboard(vendor);document.body.hidden=false;const {auth,db,a,f}=await vendorCloud;const uid=vendor.id;const revoke=()=>{document.body.hidden=true;location.replace('vendor.html');};a.onAuthStateChanged(auth,u=>{if(u?.uid!==uid)revoke();});f.onSnapshot(f.doc(db,'vendorApplications',uid),s=>{if(s.data()?.status!=='Approved'||s.data()?.assignedVendor!==vendor.name)revoke();},revoke);f.onSnapshot(f.doc(db,'vendorOwners',vendor.name),s=>{if(s.data()?.uid!==uid)revoke();},revoke);}catch{location.replace('vendor.html');}})();
function initDashboard(vendor) {
  const $ = (id) => document.getElementById(id);
  let filter = "All",
    view = "ordersSection";
  const own = (o) => o.items.filter((m) => m.vendor === vendor.name);
  $("vendorDisplayName").textContent = vendor.name;
  function renderOrders() {
    const orders = cloudOrders.filter((o) => own(o).length && (!$("vendorDate").value || orderDay(o)===$("vendorDate").value));
    $("statistics").innerHTML = ["All", ...pickupSteps, "Rejected"]
      .map(
        (s) =>
          `<div class="stat"><strong>${s === "All" ? orders.length : orders.filter((o) => s==="Accepted"?acceptedStates.includes(vendorStatus(o,vendor.name)):vendorStatus(o, vendor.name) === s).length}</strong><small>${s === "All" ? "Total orders" : s}</small></div>`,
      )
      .join("")+`<div class="stat sales-stat"><strong>${formatPrice(orders.filter(o=>vendorStatus(o,vendor.name)==="Collected").flatMap(own).reduce((n,m)=>n+m.price*m.quantity,0))}</strong><small>Collected sales</small></div>`;
    $("vendorOrderList").innerHTML =
      [...orders]
        .reverse()
        .filter(
          (o) => (filter === "All" || (filter==="Accepted"?acceptedStates.includes(vendorStatus(o,vendor.name)):vendorStatus(o, vendor.name) === filter)) && !["Collected","Rejected"].includes(vendorStatus(o,vendor.name)),
        )
        .map(o => orderCard(o, false))
        .join("") || '<p class="empty">No orders found.</p>';
  }
  function orderCard(o, history) {
          const status = vendorStatus(o, vendor.name);
          return `<article class="card"><div class="row"><h3>Order #${esc(o.id)}</h3>${statusBadge(status)}</div>${own(
            o,
          )
            .map(
              (m) =>
                `<div class="meal-row">${picture(m)}
              <div>
              <h3>${esc(orderMealName(m))} × ${m.quantity}
              </h3>
              <p>${esc(m.location)}</p>${m.note?`<p>Note: ${esc(m.note)}</p>`:""}
              <p class="price">${formatPrice(m.price * m.quantity)}
              </p>
              </div>
              </div>`,
            )
            .join(
              "",
            )}<p>Order date: ${esc(o.date)} ${o.createdAt?esc(new Date(o.createdAt).toLocaleTimeString()):""}</p>${history ? `<details class="history-details"><summary>View Details</summary>` : ""}<p>Customer: ${esc(o.customer)}</p>${o.rejectionReasons?.[vendor.name]?`<p>Reason: ${esc(o.rejectionReasons[vendor.name])}</p>`:""}
            <p>Phone: ${esc(o.phone || "Not provided")}</p>
            <p>Pickup: ${esc(o.pickup)}</p>
            <p>Vendor total: <strong>${formatPrice(own(o).reduce((n, m) => n + m.price * m.quantity, 0))}</strong>
            </p><small>Pay at pickup</small>${
            !history && nextStatuses(status).length
              ? `<div class="actions">${nextStatuses(status)
                  .map(
                    (next) =>
                      `<button class="${next === "Rejected" ? "reject" : "accept"}" data-id="${esc(o.id)}" data-action="${esc(next)}">${esc(next === "Accepted" ? "Accept Order" : next === "Rejected" ? "Reject Order" : next === "Collected" ? "Mark Collected" : next)}</button>`,
                  )
                  .join("")}</div>`
              : ""
          }${history ? "</details>" : ""}</article>`;
          }
  function renderHistory() {
    const orders = cloudOrders.filter(o => own(o).length &&
      ["Collected", "Rejected"].includes(vendorStatus(o, vendor.name)) &&
      (!$("historyDate").value || orderDay(o) === $("historyDate").value));
    const collected = orders.filter(o => vendorStatus(o, vendor.name) === "Collected");
    const rejected = orders.length - collected.length;
    const sales = collected.flatMap(own).reduce((n,m) => n + m.price*m.quantity, 0);
    $("historyStatistics").innerHTML = [["Total records",orders.length],["Collected orders",collected.length],["Rejected orders",rejected],["Collected sales",formatPrice(sales)]].map(([label,value]) => `<div class="stat ${label === "Collected sales" ? "sales-stat" : ""}"><strong>${value}</strong><small>${label}</small></div>`).join("");
    const status = $("historyFilter").value;
    $("historyOrderList").innerHTML = [...orders].reverse().filter(o => status === "All" || vendorStatus(o,vendor.name) === status).map(o => orderCard(o,true)).join("") || '<p class="empty">No order records found.</p>';
  }
  async function updateOrder(id, status) {
    if (![...pickupSteps, "Rejected"].includes(status)) return;
    let reason = null;
    if (status === "Rejected") {
      reason = await appDialog({title:"Reject Order?", message:"The student will see your reason for rejection.", action:"Reject Order", danger:true, reasons:true});
      if (!reason) return;
    } else if (["Accepted", "Collected"].includes(status)) {
      if (!await appDialog({title:status === "Accepted" ? "Accept Order?" : "Mark as Collected?", message:status === "Accepted" ? "Confirm you can prepare this order for pickup." : "Confirm the student has collected and paid for the order.", action:status === "Accepted" ? "Accept Order" : "Mark Collected"})) return;
    }
    try { await changeCloudOrder(id,status,reason); } catch(e){toast(e.message||'Unable to update order.');return;}
    renderOrders();
    toast("Order " + status.toLowerCase() + ".");
  }
  $("vendorOrderList").onclick = (e) => {
    const b = e.target.closest("[data-action]");
    if (b) updateOrder(b.dataset.id, b.dataset.action);
  };
  let expandedMeal = null;
  function renderMenu() {
    const query = $("vendorMenuSearch").value.trim().toLowerCase();
    const meals = getMeals().filter((m) => m.vendor === vendor.name && m.name.toLowerCase().includes(query));
    $("vendorMenuCount").textContent = `${meals.length} menu items`;
    $("vendorMealList").innerHTML =
      meals
        .map(
          (m) =>
            `<article class="card menu-card"><details name="vendor-menu" data-menu-id="${Number(m.id)}" ${expandedMeal === m.id ? "open" : ""}><summary class="meal-row menu-summary">${picture(m)}<div>
          <h3>${esc(m.name)}</h3>
          <p class="price">${formatPrice(minimum(m))}</p>
          <p class="${m.available ? "success" : "danger"}">${m.available ? "Available" : "Sold Out"}</p>
          </div>
          <span class="menu-chevron" aria-hidden="true"></span></summary>
          <form data-meal="${Number(m.id)}"><label for="price-${m.id}">Price (RM)</label><input id="price-${m.id}" name="price" type="number" min="0" step="0.01" value="${Number(m.price).toFixed(2)}" required><label for="availability-${m.id}">Availability</label><select id="availability-${m.id}" name="available"><option value="true" ${m.available ? "selected" : ""}>Available</option><option value="false" ${!m.available ? "selected" : ""}>Sold Out</option></select><label>Description</label><textarea name="description" required>${esc(m.description)}</textarea>${(m.groups||[]).map((g,i)=>`<fieldset><legend>${esc(g.name)}</legend>${g.options.map((o,j)=>`<label>${esc(o.name)} (RM)</label><input type="number" min="0" step="0.01" name="p${i}_${j}" value="${o.price}" required><label class="option-row"><input type="checkbox" name="a${i}_${j}" ${o.available?"checked":""}> Available</label>`).join("")}</fieldset>`).join("")}<button class="primary wide">Save Changes</button></form></details></article>`,
        )
        .join("") || '<p class="empty">No meals found.</p>';
  }
  $("vendorMenuSearch").oninput = renderMenu;
  $("vendorMealList").addEventListener("toggle", (e) => {
    const panel = e.target;
    if (!panel.matches("details[data-menu-id]")) return;
    const id = Number(panel.dataset.menuId);
    if (panel.open) {
      expandedMeal = id;
      $("vendorMealList").querySelectorAll("details[open]").forEach(other => {
        if (other !== panel) other.open = false;
      });
    } else if (expandedMeal === id) expandedMeal = null;
  }, true);
  $("vendorMealList").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target,
      price = Number(f.elements.price.value),
      meals = getMeals(),
      m = meals.find(
        (m) => m.id === Number(f.dataset.meal) && m.vendor === vendor.name,
      );
    if (!m || !Number.isFinite(price) || price < 0) {
      toast("Enter a valid price.");
      return;
    }
    m.price = Math.round(price * 100) / 100;
    m.available = f.elements.available.value === "true";
    m.description=f.elements.description.value.trim(); (m.groups||[]).forEach((g,i)=>g.options.forEach((o,j)=>{o.price=Number(f.elements[`p${i}_${j}`].value);o.available=f.elements[`a${i}_${j}`].checked;}));
    const button=f.querySelector('button'); button.disabled=true;
    try { await saveCloudMeal(m); expandedMeal=m.id; renderMenu(); toast(m.name + " updated in cloud."); }
    catch(err) { toast(err.message || 'Menu update failed.'); }
    finally { button.disabled=false; }
  };
  document.querySelectorAll("[data-status]").forEach(
    (b) =>
      (b.onclick = () => {
        filter = b.dataset.status;
        document
          .querySelectorAll("[data-status]")
          .forEach((x) => x.classList.toggle("active", x === b));
        renderOrders();
      }),
  );
  document.querySelectorAll("[data-view]").forEach(
    (b) =>
      (b.onclick = () => {
        view = b.dataset.view;
        ["ordersSection", "historySection", "menuManagement"].forEach(
          (id) => ($(id).hidden = id !== view),
        );
        document
          .querySelectorAll("[data-view]")
          .forEach((x) => x.classList.toggle("active", x === b));
        $("vendorHero").hidden = view === "historySection";
        $("vendorPageTitle").textContent = view === "historySection" ? "Vendor History" : view === "menuManagement" ? "Vendor Menu" : "Vendor Dashboard";
        if (view === "ordersSection") renderOrders();
        else if (view === "historySection") renderHistory();
        else renderMenu();
        window.scrollTo(0, 0);
      }),
  );
  $("vendorDate").value = day();
  $("vendorDate").onchange = renderOrders;
  $("historyDate").value = day();
  $("historyDate").onchange = renderHistory;
  $("historyFilter").onchange = renderHistory;
  $("historyAllDates").onclick = () => { $("historyDate").value = ""; renderHistory(); };
  document.body.classList.toggle("dark", read("budgetBitesDark", false));
  $("refresh").onclick = renderOrders;
  $("logout").onclick = async () => {
    if (!await appDialog({title:"Log out?",message:"You can sign in again at any time.",action:"Log out"})) return;
    await vendorLogout();
    location.replace("vendor.html");
  };
  window.addEventListener("storage", (e) => {
    if (e.key === ORDER_KEY) { if (view === "ordersSection") renderOrders(); else if (view === "historySection") renderHistory(); }
  });
  window.addEventListener("pageshow", async () => {
    if (!(await currentVendor().catch(()=>null)) || (await currentVendor().catch(()=>null))?.name !== vendor.name)
      location.replace("vendor.html");
    else if (view === "ordersSection") renderOrders();
    else if (view === "historySection") renderHistory();
  });
  renderOrders();
  vendorCloud.then(({db,f})=>watchOrders(db,f,"vendor",vendor.name,()=>{ $("orderSyncStatus").textContent=ordersReady?"Cloud orders connected.":"Orders offline or syncing.";if(view==="ordersSection")renderOrders();else if(view==="historySection")renderHistory();}));
  vendorCloud.then(({db,f})=>startCloudMenu(db,f,()=>{
    $("menuSyncStatus").textContent=cloudMenuReady?'Cloud menu connected.':'Menu offline or syncing; saving unavailable.';
    // Avoid replacing a form while the vendor is editing it.
    if(view==='menuManagement' && !$("vendorMealList").querySelector('details[open]')) renderMenu();
  })).catch(()=>{$("menuSyncStatus").textContent='Cloud menu unavailable.';});
}
