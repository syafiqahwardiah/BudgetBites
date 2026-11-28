let meals = getMeals(),
  cart = read(studentCartKey(), []),
  orders = read(ORDER_KEY, []),
  page = "homePage",
  budget = "all",
  selectedId = null,
  quantity = 1,
  selectedVendorName = "";

const $ = (id) => document.getElementById(id);
function showPage(id) {
  if (["ordersPage", "budgetPage"].includes(id) && !currentStudent()) {
    authReturn = id;
    id = "accountPage";
    toast("Please register or log in first.");
  }
  page = id;
  ["homePage", "vendorMenuPage", "cartPage", "ordersPage", "budgetPage", "accountPage"].forEach(
    (p) => ($(p).hidden = p !== id),
  );
  document
    .querySelectorAll("[data-page]")
    .forEach((b) => b.classList.toggle("active", b.dataset.page === (id === "vendorMenuPage" ? "homePage" : id)));
  if (id === "homePage") displayMeals();
  if (id === "vendorMenuPage") renderVendorMenu();
  if (id === "cartPage") displayCart();
  if (id === "ordersPage") displayOrders();
  if (id === "budgetPage") displayBudget();
  if (id === "accountPage") loadProfile();
  renderNotifications();
  window.scrollTo(0, 0);
}
function displayMeals() {
  meals = getMeals();
  const q = $("searchInput").value.toLowerCase().trim(),
    max = $("maxBudget").value;
  const list = meals.filter(
    (m) =>
      m.available && Number.isFinite(minimum(m)) && (!$("categoryFilter").value || m.category === $("categoryFilter").value) &&
      (m.name.toLowerCase().includes(q) ||
        m.vendor.toLowerCase().includes(q)) &&
      (!$("vendorFilter").value || m.vendor === $("vendorFilter").value) &&
      (budget === "all" ||
        (budget === "5" && minimum(m) <= 5) ||
        (budget === "10" && minimum(m) > 5 && minimum(m) <= 10) ||
        (budget === "15" && minimum(m) > 10 && minimum(m) <= 15)) &&
      (max === "" || minimum(m) <= Number(max)),
  );
  const sort = $("sortMeals").value; if(sort==='low')list.sort((a,b)=>minimum(a)-minimum(b)); if(sort==='high')list.sort((a,b)=>minimum(b)-minimum(a)); if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
  const v=vendorInfo($("vendorFilter").value); $("vendorBanner").innerHTML=v?`<section class="card"><img class="vendor-banner" src="${esc(v.image)}" alt="${esc(v.name)}"><h2>${esc(v.name)}</h2><p>${esc(v.location)}</p>${directions(v.name)}</section>`:''; renderHomeBudget();
  $("resultCount").textContent = list.length + " meals found";
  $("foodContainer").innerHTML =
    list
      .map(
        (m) =>
          `<article class="card">${picture(m)}<h3>${esc(m.name)}</h3><p class="price">${m.groups?.length?"From ":""}${formatPrice(minimum(m))}</p><p class="muted">${esc(m.vendor)}</p><button class="primary wide" onclick="viewDetails(${Number(m.id)})">View Details</button></article>`,
      )
      .join("") || '<p class="empty">No matching meals.</p>';
}
function viewDetails(id) {
  selectedId = id;
  quantity = 1;
  renderDetails();
  const sheet = $("detailsPage");
  if (!sheet.open) sheet.showModal();
  $("foodDetails").scrollTop = 0;
  $("closeDetails").focus();
}
function renderDetails() {
  const m = getMeals().find((m) => m.id === selectedId);
  $("sheetTitle").textContent = m?.name || "Meal not found";
  $("foodDetails").innerHTML = m
    ? `
    <div class="detail-image">${picture(m)}</div>
    <div class="row sheet-price"><p class="price">${formatPrice(minimum(m))}</p><span class="${m.available ? "success" : "danger"}">${m.available ? "● Available" : "● Sold Out"}</span></div>
    <h3>Description</h3><p>${esc(m.description)}</p>
    <section class="sheet-info"><p><strong>Vendor</strong><br>${esc(m.vendor)}</p><p><strong>Pickup location</strong><br>${esc(m.location)}</p><p>Pay during pickup.</p>${directions(m.vendor)}</section>${optionFields(m)}<label for="mealNote">Special instructions (optional)</label><textarea id="mealNote" maxlength="120"></textarea><p id="budgetWarning" class="danger"></p>`
    : "This meal is no longer listed.";
  $("foodDetails").oninput=updateSheetQuantity; updateSheetQuantity();
}
function updateSheetQuantity() {
  const m = getMeals().find((m) => m.id === selectedId);
  $("sheetQty").textContent = quantity;
  $("qtyMinus").disabled = quantity <= 1 || !m?.available;
  $("qtyPlus").disabled = quantity >= 20 || !m?.available;
  const price=m?configured(m,selectedChoices()):null; $("sheetAdd").disabled = !m?.available || price===null; const limit=Number($("maxBudget").value|| (budget==="all"?Infinity:budget)); if($("budgetWarning"))$("budgetWarning").textContent=price!==null&&price>limit?"Selected meal exceeds your budget.":"";
  $("sheetAdd").textContent = m?.available && price!==null
    ? `Add to Cart · ${formatPrice(price * quantity)}`
    : "Unavailable";
}
function changeQuantity(n) {
  quantity = Math.max(1, Math.min(20, quantity + n));
  updateSheetQuantity();
}
$("closeDetails").onclick = () => $("detailsPage").close();
$("qtyMinus").onclick = () => changeQuantity(-1);
$("qtyPlus").onclick = () => changeQuantity(1);
$("sheetAdd").onclick = addToCart;
$("detailsPage").addEventListener("click", (e) => {
  if (e.target !== $("detailsPage")) return;
  const r = e.target.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    e.target.close();
});
$("detailsPage").addEventListener("close", () => {
  selectedId = null;
});
function saveCart() {
  write(studentCartKey(), cart);
  $("cartCount").textContent = cart.reduce((n, m) => n + m.quantity, 0) || "";
}
function addToCart() {
  const m = getMeals().find((m) => m.id === selectedId);
  if (!m?.available) {
    toast("Meal is no longer available.");
    renderDetails();
    return;
  }
  cart = read(studentCartKey(), []);
  const choices=selectedChoices(), price=configured(m,choices), note=$("mealNote").value.trim(); if(price===null)return; const lineKey=JSON.stringify([m.id,choices,note]); const existing=cart.find(i=>i.lineKey===lineKey);
  if (existing) {
    existing.quantity = Math.min(20, existing.quantity + quantity);
  } else {
    cart.push({ ...m, price, choices, note, lineKey, quantity, name:m.name+(Object.values(choices).flat().length?" — "+Object.values(choices).flat().join(", "):"") });
  }
  saveCart();
  $("detailsPage").close();
  toast("Added to cart.");
}
function selectedCart() {
  return cart.filter(m => m.selected !== false);
}
function calculateTotal() {
  return selectedCart().reduce((n, m) => n + m.price * m.quantity, 0);
}
let checkoutStudent = null;
let reviewedOrder = null;
function selectCartItems(indices, checked) {
  const latest = read(studentCartKey(), []);
  if (JSON.stringify(latest) !== JSON.stringify(cart)) { displayCart(); return; }
  indices.forEach(i => { if (cart[i]) cart[i].selected = checked; });
  saveCart();
  displayCart();
}
function displayCart() {
  cart = read(studentCartKey(), []);
  const groups = new Map();
  for (const m of cart) {
    const key = JSON.stringify([m.vendor, m.location]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  }
  $("cartItems").innerHTML =
    [...groups.values()]
      .map(
        (items) => `
    <section class="card receipt-group"><label class="cart-select-label"><input type="checkbox" data-cart-group="${items.map(m=>cart.indexOf(m)).join(",")}" ${items.every(m=>m.selected!==false)?"checked":""}><strong>${esc(items[0].vendor)}</strong></label>
    ${items.map((m) => `<div class="meal-row cart-meal"><input type="checkbox" data-cart-item="${cart.indexOf(m)}" aria-label="Select ${esc(m.name)}" ${m.selected!==false?"checked":""}>${picture(m)}<div><h3>${esc(m.name)}</h3>${m.note?`<p>${esc(m.note)}</p>`:""}<p class="muted">${formatPrice(m.price)} / meal</p><p class="price">${formatPrice(m.price * m.quantity)}</p><div class="quantity"><button aria-label="Decrease quantity" onclick="updateCartQuantity(${cart.indexOf(m)},-1)" ${m.quantity <= 1 ? "disabled" : ""}>−</button>${m.quantity}<button aria-label="Increase quantity" onclick="updateCartQuantity(${cart.indexOf(m)},1)" ${m.quantity >= 20 ? "disabled" : ""}>+</button><button class="danger" onclick="removeItem(${cart.indexOf(m)})">Remove</button></div></div></div>`).join("")}
    <p class="pickup-location">Pickup: ${esc(items[0].location)}</p><div class="row"><span>Selected vendor subtotal</span><strong>${formatPrice(items.filter(m=>m.selected!==false).reduce((n, m) => n + m.price * m.quantity, 0))}</strong></div></section>`,
      )
      .join("") || '<p class="empty">Your cart is empty.</p>';
  $("cartTotal").textContent = $("cartSubtotal").textContent =
    formatPrice(calculateTotal());
  const selectedCount = selectedCart().length;
  $("selectAllCart").checked = !!cart.length && selectedCount === cart.length;
  $("selectAllCart").indeterminate = selectedCount > 0 && selectedCount < cart.length;
  $("selectAllCart").disabled = !cart.length;
  $("cartSelectionCount").textContent = `${selectedCount} of ${cart.length} items selected`;
  $("cartItems").querySelectorAll("[data-cart-item]").forEach(el => {
    el.onchange = () => selectCartItems([Number(el.dataset.cartItem)], el.checked);
  });
  $("cartItems").querySelectorAll("[data-cart-group]").forEach(el => {
    const indices = el.dataset.cartGroup.split(",").map(Number);
    const count = indices.filter(i=>cart[i].selected!==false).length;
    el.indeterminate = count > 0 && count < indices.length;
    el.onchange = () => selectCartItems(indices, el.checked);
  });
  const student = currentStudent();
  $("checkout").hidden = !student;
  $("guestMessage").hidden = !!student;
  $("guestCheckout").hidden = !!student || !cart.length;
  $("confirmCheckout").hidden = !student;
  $("confirmCheckout").disabled = !selectedCount;
  $("guestCheckout").disabled = !selectedCount;
  if (student && checkoutStudent !== student.id) {
    $("customerName").value = student.name;
    $("phoneNumber").value = student.phone;
  }
  checkoutStudent = student?.id || null;
}
function updateCartQuantity(id, n) {
  cart = read(studentCartKey(), []);
  const m = cart[id];
  if (m) m.quantity = Math.max(1, Math.min(20, m.quantity + n));
  saveCart();
  displayCart();
}
async function removeItem(id) {
  const key = studentCartKey(), before = read(key, []), item = before[id];
  if (!item || !await appDialog({title:"Remove meal?",message:"Remove " + item.name + " from your cart?",action:"Remove",danger:true})) return;
  if (key !== studentCartKey() || JSON.stringify(read(key, [])) !== JSON.stringify(before)) { displayCart(); return; }
  cart = before.filter((m,i) => i !== id);
  saveCart();
  displayCart();
}
function placeOrder(event, confirmed = false) {
  event?.preventDefault();
  const student = currentStudent();
  if (!student) {
    authReturn = "cartPage";
    showPage("accountPage");
    return;
  }
  const error = $("orderError");
  error.textContent = "";
  cart = read(studentCartKey(), []);
  const customer = $("customerName").value.trim(),
    phone = $("phoneNumber").value.replace(/[\s-]/g, ""),
    pickup = $("pickupTime").value;
  const selected = selectedCart();
  if (!selected.length) { error.textContent = "Select at least one meal to order."; return; }
  if (!customer || !/^01[0-9]{8,9}$/.test(phone) || !pickup) {
    error.textContent =
      "Enter your name, valid Malaysian mobile number and pickup time.";
    return;
  }
  const latest = getMeals();
  let changed = false;
  for (const item of selected) {
    const m = latest.find((m) => m.id === item.id);
    if (!m?.available) {
      error.textContent =
        item.name + " is sold out. Deselect it or remove it before ordering.";
      return;
    }
    const price=configured(m,item.choices||{}); if(price===null){error.textContent="A selected option is unavailable. Remove and reselect the meal.";return;}
    if (price !== item.price) {
      item.price = price;
      changed = true;
    }
  }
  if (changed) {
    saveCart();
    displayCart();
    error.textContent =
      "Prices changed. Review your new total and confirm again.";
    return;
  }
  const snapshot = JSON.stringify([student.id, customer, phone, pickup, selected]);
  if (!confirmed || snapshot !== reviewedOrder) {
    reviewedOrder = snapshot;
    $("confirmNames").textContent =
      "Confirm pickup order for '" + selected.map((m) => m.name).join(", ") + "'?";
    $("confirmTotal").textContent = formatPrice(calculateTotal());
    if (!$("confirmDialog").open) $("confirmDialog").showModal();
    return;
  }
  reviewedOrder = null;
  orders = read(ORDER_KEY, []);
  const vendorStatuses = Object.fromEntries(
    selected.map((m) => [m.vendor, "Pending"]),
  );
  orders.push({
    id: "BB-" + Date.now(),
    studentId: student.id,
    customer,
    phone,
    pickup,
    items: selected.map(({selected, ...m}) => m),
    total: calculateTotal(),
    status: "Pending",
    vendorStatuses,
    date: new Date().toLocaleDateString(), createdAt:new Date().toISOString(),
  });
  write(ORDER_KEY, orders);
  cart = cart.filter(m => m.selected === false);
  saveCart();
  $("checkout").reset();
  checkoutStudent = null;
  orderTab = "active";
  document
    .querySelectorAll("[data-order-tab]")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.orderTab === orderTab),
    );
  showPage("ordersPage");
  $("successOrder").textContent = "Order #" + orders[orders.length - 1].id;
  $("successDialog").showModal();
}
let orderTab = "active";
function displayOrders() {
  const student = currentStudent();
  orders = read(ORDER_KEY, []);
  const own = orders.filter((o) => student && o.studentId === student.id);
  const visible = own
    .filter((o) => orderComplete(o) === (orderTab === "history"))
    .filter(o=>!$("orderDate").value||orderDay(o)===$("orderDate").value).filter(o=>$("orderStatus").value==="All"||o.items.some(m=>vendorStatus(o,m.vendor)===$("orderStatus").value))
    .reverse();
  $("orderCount").textContent =
    `${visible.length} ${orderTab === "active" ? "active" : "past"} order(s)`;
  $("orderList").innerHTML =
    visible
      .map((o) => {
        const vendors = [...new Set(o.items.map((m) => m.vendor))];
        const accepted = o.items
          .filter((m) => acceptedStates.includes(vendorStatus(o, m.vendor)))
          .reduce((n, m) => n + m.price * m.quantity, 0);
        return `<article class="card tracking-card" data-order-id="${esc(o.id)}"><div class="row"><h3>Order #${esc(o.id)}</h3>${statusBadge(overallStatus(o))}</div><p class="muted">${esc(o.date)} · Pickup ${esc(o.pickup)}</p>${vendors
          .map((v) => {
            const state = vendorStatus(o, v),
              items = o.items.filter((m) => m.vendor === v);
            return `<section class="tracking-vendor"><div class="row"><strong>${esc(v)}</strong></div>${
              state === "Rejected"
                ? '<p class="danger">This vendor rejected your request. No payment is due.</p>'
                : `
<h4 class="tracking-title">Pickup Progress</h4>

<ol class="tracking-steps" aria-label="Pickup progress">
    ${pickupSteps
      .map((step, i) => {
        const currentIndex = pickupSteps.indexOf(state);

        const stepClass =
          i < currentIndex
            ? "completed"
            : i === currentIndex
              ? "current"
              : "upcoming";

        const descriptions = [
          "Order successfully submitted",
          "Vendor accepted your order",
          "Your meal is being prepared",
          "Your meal is ready for collection",
          "Order successfully collected",
        ];

        return `
            <li class="${stepClass}"
                ${step === state ? 'aria-current="step"' : ""}>

                <span class="step-icon" aria-hidden="true">
                    ${
                      i < currentIndex || state === "Collected"
                        ? "✓"
                        : i === currentIndex
                          ? "◷"
                          : ""
                    }
                </span>

                <div class="step-content">
                    <strong>${esc(step)}</strong>
                    <small>${
                      i <= currentIndex ? descriptions[i] : "Awaiting progress"
                    }</small>
                </div>

            </li>
        `;
      })
      .join("")}
</ol>
`
            }${items
              .map(
                (m) => `<div class="meal-row">${picture(m)}<div>
            <h3>${esc(m.name)} × ${m.quantity}
            </h3><p>Pickup: ${esc(m.location)}</p>
            <p class="price">${formatPrice(m.price * m.quantity)}</p>
            </div>
            </div>`,
              )
              .join(
                "",
              )}${directions(v)}${o.rejectionReasons?.[v]?`<p class="danger">Reason: ${esc(o.rejectionReasons[v])}</p>`:""}${o.vendorUpdatedAt?.[v] ? `<small class="order-updated">Last updated: ${esc(new Date(o.vendorUpdatedAt[v]).toLocaleString())}</small>` : ""}</section>`;
          })
          .join(
            "",
          )}<p>Original total: <strong>${formatPrice(o.total)}</strong></p>
          <p>Accepted order value: <strong>${formatPrice(accepted)}</strong></p>
          <small>Pay directly to vendors at pickup. Payment is not tracked.</small></article>`;
      })
      .join("") ||
    `<p class="empty">${orderTab === "active" ? "No active orders. Browse meals to place an order." : "No completed or rejected orders yet."}</p>`;
}
document.querySelectorAll("[data-order-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      orderTab = b.dataset.orderTab;
      document.querySelectorAll("[data-order-tab]").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      displayOrders();
    }),
);
$("clearFilters").onclick = () => {
  $("searchInput").value = "";
  $("maxBudget").value = "";
  $("vendorFilter").value = ""; $("categoryFilter").value=""; $("sortMeals").value="default";
  budget = "all";
  document
    .querySelectorAll("[data-budget]")
    .forEach((b) => b.classList.toggle("active", b.dataset.budget === "all"));
  displayMeals();
};
$("searchInput").addEventListener("input", displayMeals);
$("maxBudget").addEventListener("input", () => {
  budget = "all";
  document
    .querySelectorAll("[data-budget]")
    .forEach((b) => b.classList.toggle("active", b.dataset.budget === "all"));
  displayMeals();
});
document.querySelectorAll("[data-budget]").forEach(
  (b) =>
    (b.onclick = () => {
      budget = b.dataset.budget;
      $("maxBudget").value = "";
      document
        .querySelectorAll("[data-budget]")
        .forEach((x) => x.classList.toggle("active", x === b));
      displayMeals();
    }),
);
document
  .querySelectorAll("[data-page]")
  .forEach((b) => (b.onclick = () => showPage(b.dataset.page)));
$("selectAllCart").onchange = () => selectCartItems(cart.map((_,i)=>i), $("selectAllCart").checked);
$("checkout").addEventListener("submit", placeOrder);
function refresh() {
  if (page === "homePage") displayMeals();
  if (page === "vendorMenuPage") renderVendorMenu();
  if ($("detailsPage").open) updateSheetQuantity();
  if (page === "ordersPage") displayOrders();
  if (page === "cartPage") displayCart();
  if (page === "budgetPage") displayBudget();
}
window.addEventListener("storage", (e) => {
  if ([MEAL_STORAGE_KEY, ORDER_KEY, CART_KEY, studentCartKey()].includes(e.key)) refresh();
  if (e.key === ORDER_KEY) renderNotifications(true);
  if (e.key?.startsWith("bbNotification")) renderNotifications();
});
window.addEventListener("pageshow", () => { refresh(); renderNotifications(true); });
function budgetInfo(){const u=currentStudent(); const limit=read('budgetBitesLimit:'+u?.id,15);const spent=read(ORDER_KEY,[]).filter(o=>u&&o.studentId===u.id).flatMap(o=>o.items.filter(m=>vendorStatus(o,m.vendor)==='Collected'&&(o.vendorUpdatedAt?.[m.vendor]?day(new Date(o.vendorUpdatedAt[m.vendor])):orderDay(o))===day())).reduce((s,m)=>s+m.price*m.quantity,0);return {limit,spent};}
function renderHomeBudget(){const b=budgetInfo();$("homeBudget").innerHTML=currentStudent()?`<strong>Today's food budget</strong><p>${formatPrice(b.spent)} collected · ${formatPrice(b.limit-b.spent)} remaining</p><button onclick="showPage('budgetPage')">Manage budget</button>`:'<p>Log in to track your daily food budget.</p>';}
function displayBudget(){const b=budgetInfo();$("dailyLimit").value=b.limit;$("spending").textContent=formatPrice(b.spent);$("spendingCount").textContent='Daily limit: '+formatPrice(b.limit);$("remainingBudget").textContent='Remaining: '+formatPrice(b.limit-b.spent);}
function optionFields(m){return (m.groups||[]).map((g,i)=>`<fieldset><legend>${esc(g.name)} (${g.multi?'optional':'choose one'})</legend>${g.options.map((o,j)=>`<label class="option-row"><input type="${g.multi?'checkbox':'radio'}" name="choice${i}" data-group="${esc(g.name)}" value="${esc(o.name)}" ${!o.available?'disabled':''} ${!g.multi&&j===g.options.findIndex(x=>x.available)?'checked':''}> ${esc(o.name)} · ${formatPrice(o.price)} ${g.name==='Flavour add-on'?'(cold ×2; unavailable blended)':''} ${o.available?'':'— Sold out'}</label>`).join('')}</fieldset>`).join('');}
function selectedChoices(){const result={};document.querySelectorAll('#foodDetails input[data-group]:checked').forEach(e=>(result[e.dataset.group]??=[]).push(e.value));return result;}
function loadProfile() {
  const p = currentStudent();
  $("authPanel").hidden = !!p;
  $("profilePanel").hidden = !p;
  $("profileName").value = p?.name || "";
  $("profilePhone").value = p?.phone || "";
  $("profileEmail").value = p?.email || "";
}
$("saveProfile").onclick = () => {
  const p = currentStudent();
  if (!p) return;
  const name = $("profileName").value.trim(),
    phone = $("profilePhone").value.replace(/[\s-]/g, "");
  if (!name || !/^01[0-9]{8,9}$/.test(phone))
    return toast("Enter a name and valid mobile number.");
  write(
    STUDENT_KEY,
    read(STUDENT_KEY, []).map((u) =>
      u.id === p.id ? { ...u, name, phone } : u,
    ),
  );
  toast("Profile saved.");
};
$("guestCheckout").onclick = () => {
  authReturn = "cartPage";
  showPage("accountPage");
};
$("logoutStudent").onclick = async () => {
  if (!await appDialog({title:"Log out?",message:"Your account and order history will be retained.",action:"Log out"})) return;
  sessionStorage.removeItem(SESSION_KEY);
  cart = read(studentCartKey(), []);
  saveCart();
  showPage("homePage");
  toast("Logged out.");
};
function applyTheme() {
  document.body.classList.toggle("dark", read("budgetBitesDark", false));
}
$("themeToggle").onclick = () => {
  write("budgetBitesDark", !read("budgetBitesDark", false));
  applyTheme();
};
applyTheme();
for (const vendor of new Set(getMeals().map((m) => m.vendor)))
  $("vendorFilter").add(new Option(vendor, vendor));
$("vendorFilter").onchange = () => {
  const name = $("vendorFilter").value;
  $("vendorFilter").value = "";
  if (name) openVendorMenu(name); else displayMeals();
};
for(const c of [...new Set(getMeals().map(m=>m.category))])$("categoryFilter").add(new Option(c,c));
$("categoryFilter").onchange=$("sortMeals").onchange=displayMeals;
$("orderDate").onchange=$("orderStatus").onchange=displayOrders;
$("saveLimit").onclick=()=>{const n=Number($("dailyLimit").value);if(Number.isFinite(n)&&n>=0){write('budgetBitesLimit:'+currentStudent().id,n);displayBudget();toast('Budget saved.');}};
$("vendorCards").innerHTML=vendorsData.map((v,i)=>`<button class="vendor-tile" onclick="selectVendor(${i})"><img src="${esc(v.image)}" alt=""><strong>${esc(v.name)}</strong></button>`).join('');
function selectVendor(i) { openVendorMenu(vendorsData[i].name); }
function openVendorMenu(name) {
  if (!vendorInfo(name)) return;
  selectedVendorName = name;
  $("vendorMenuSearch").value = "";
  $("vendorMenuMax").value = "";
  $("vendorMenuSort").value = "default";
  showPage("vendorMenuPage");
}
function renderVendorMenu() {
  const v = vendorInfo(selectedVendorName);
  if (!v) return;
  $("vendorMenuHeader").innerHTML = `<img class="vendor-banner" src="${esc(v.image)}" alt="${esc(v.name)}"><h1>${esc(v.name)}</h1><p>${esc(v.location)}</p>${directions(v.name)}`;
  const q = $("vendorMenuSearch").value.trim().toLowerCase();
  const max = $("vendorMenuMax").value;
  const list = getMeals().filter(m => m.vendor === v.name && m.available && Number.isFinite(minimum(m)) && m.name.toLowerCase().includes(q) && (max === "" || minimum(m) <= Number(max)));
  const sort = $("vendorMenuSort").value;
  if (sort === "low") list.sort((a,b) => minimum(a)-minimum(b));
  if (sort === "high") list.sort((a,b) => minimum(b)-minimum(a));
  if (sort === "name") list.sort((a,b) => a.name.localeCompare(b.name));
  $("vendorMenuCount").textContent = list.length + " meals found";
  $("vendorMenuMeals").innerHTML = list.map(m => `<article class="card">${picture(m)}<h3>${esc(m.name)}</h3><p class="price">${m.groups?.length ? "From " : ""}${formatPrice(minimum(m))}</p><button class="primary wide" onclick="viewDetails(${Number(m.id)})">View Details</button></article>`).join("") || '<p class="empty">No matching meals.</p>';
}
$("backToVendors").onclick = () => { showPage("homePage"); $("vendorCards").scrollIntoView({block:"center"}); };
$("vendorMenuSearch").oninput = $("vendorMenuMax").oninput = renderVendorMenu;
$("vendorMenuSort").onchange = renderVendorMenu;
// Notifications are retained per student, including each observed status transition.
function notificationRecords() {
  const u = currentStudent();
  if (!u) return [];
  const key = "bbNotificationEvents:" + u.id;
  const records = read(key, []);
  const known = new Set(records.map(n => n.key));
  for (const o of read(ORDER_KEY, []).filter(o => o.studentId === u.id)) {
    for (const [vendor, status] of Object.entries(o.vendorStatuses || {})) {
      if (status === "Pending") continue;
      const time = o.vendorUpdatedAt?.[vendor] || o.createdAt || o.date;
      const id = JSON.stringify([o.id, vendor, status, time]);
      if (known.has(id)) continue;
      records.push({key:id, order:o.id, vendor, status, time, reason:o.rejectionReasons?.[vendor] || "", meals:o.items.filter(m=>m.vendor===vendor).map(m=>m.name).join(", ")});
      known.add(id);
    }
  }
  const sorted = records.sort((a,b)=>new Date(b.time)-new Date(a.time));
  if (JSON.stringify(sorted) !== JSON.stringify(read(key, []))) write(key, sorted);
  return sorted;
}
function notificationMessage(n) {
  const messages = {Accepted:"Order accepted", Rejected:"Order rejected", Preparing:"Your meal is being prepared", "Ready for Pickup":"Your meal is ready for pickup", Collected:"Order collected"};
  return messages[n.status] || n.status;
}
function renderNotifications(announce=false) {
  const u = currentStudent();
  const records = notificationRecords();
  const readIds = new Set(u ? read("bbNotificationRead:"+u.id, []) : []);
  const seen = new Set(u ? read("bbNotificationSeen:"+u.id, []) : []);
  const unread = records.filter(n=>!readIds.has(n.key));
  $("notificationCount").hidden = !unread.length;
  $("notificationCount").textContent = unread.length;
  $("notificationBell").setAttribute("aria-label", `Order notifications, ${unread.length} unread`);
  $("notificationList").innerHTML = records.map((n,i)=>`<article class="card notification-card ${readIds.has(n.key)?"":"notification-unread"}"><strong>${esc(notificationMessage(n))}</strong><p>${esc(n.vendor)} · ${esc(n.meals)}</p>${n.reason?`<p class="danger">Reason: ${esc(n.reason)}</p>`:""}<small>${esc(n.order)} · ${esc(new Date(n.time).toLocaleString())}</small><button type="button" data-notification-index="${i}">View Order</button></article>`).join("") || '<p class="muted">No notifications yet.</p>';
  $("readNotifications").disabled = !unread.length;
  const fresh = records.filter(n=>!seen.has(n.key));
  if (announce && fresh.length) toast(fresh.length===1 ? notificationMessage(fresh[0])+": "+fresh[0].vendor+(fresh[0].reason?" — "+fresh[0].reason:"") : `${fresh.length} new order updates. Check notifications.`);
  if (u && fresh.length) write("bbNotificationSeen:"+u.id, records.map(n=>n.key));
}
$("notificationBell").onclick = () => {
  if (!currentStudent()) { authReturn="homePage"; showPage("accountPage"); toast("Log in to view notifications."); return; }
  renderNotifications(); $("notificationDialog").showModal();
};
$("closeNotifications").onclick = () => $("notificationDialog").close();
$("readNotifications").onclick = () => { const u=currentStudent(); if (!u) return; write("bbNotificationRead:"+u.id, notificationRecords().map(n=>n.key)); renderNotifications(); };
$("notificationList").onclick = e => {
  const button=e.target.closest("[data-notification-index]"); if (!button) return;
  const u=currentStudent(), n=notificationRecords()[Number(button.dataset.notificationIndex)]; if (!u||!n) return;
  const o=read(ORDER_KEY,[]).find(o=>o.id===n.order&&o.studentId===u.id); if (!o) return;
  write("bbNotificationRead:"+u.id,[...new Set([...read("bbNotificationRead:"+u.id,[]),n.key])]);
  $("notificationDialog").close(); orderTab=orderComplete(o)?"history":"active";
  $("orderDate").value=""; $("orderStatus").value="All";
  document.querySelectorAll("[data-order-tab]").forEach(b=>b.classList.toggle("active",b.dataset.orderTab===orderTab));
  showPage("ordersPage");
  [...document.querySelectorAll("[data-order-id]")].find(el=>el.dataset.orderId===o.id)?.scrollIntoView({block:"center"});
};
saveCart();
showPage("homePage");

$("cancelOrder").onclick = () => $("confirmDialog").close();
$("submitOrder").onclick = () => {
  $("confirmDialog").close();
  placeOrder(null, true);
};
$("viewOrder").onclick = () => $("successDialog").close();
