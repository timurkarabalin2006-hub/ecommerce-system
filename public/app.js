const API_BASE = '/api';

let cachedProducts = [];
let cachedCustomers = [];

// Helper to call REST API and display response in the live inspector
async function apiRequest(method, path, body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body !== null) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${API_BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));

  document.getElementById('lastRequestMeta').textContent = `${method} ${API_BASE}${path} -> HTTP ${res.status}`;
  document.getElementById('apiOutput').textContent = JSON.stringify(data, null, 2);

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

// Tab switching
document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// Health check
async function checkHealth() {
  const badge = document.getElementById('healthBadge');
  try {
    await fetch(`${API_BASE}/health`).then((r) => r.json());
    badge.textContent = 'API Online';
    badge.className = 'badge badge-ok';
  } catch {
    badge.textContent = 'API Offline';
    badge.className = 'badge badge-err';
  }
}

// ---------------- CUSTOMERS ----------------
async function loadCustomers() {
  const list = await apiRequest('GET', '/customers');
  cachedCustomers = list;
  const tbody = document.getElementById('customersTable');
  tbody.innerHTML = list.map((c) => `
    <tr>
      <td>${escapeHtml(c.name)}</td>
      <td>${escapeHtml(c.email)}</td>
      <td>${escapeHtml(c.phone || '-')}</td>
      <td>
        <button class="btn-secondary btn-sm" onclick='editCustomer(${JSON.stringify(c)})'>Edit</button>
        <button class="btn-danger btn-sm" onclick="deleteCustomer('${c._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
  populateOrderCustomerSelect();
}

function editCustomer(c) {
  document.getElementById('customerId').value = c._id;
  document.getElementById('custName').value = c.name;
  document.getElementById('custEmail').value = c.email;
  document.getElementById('custPhone').value = c.phone || '';
  document.getElementById('custAddress').value = c.address || '';
}

async function deleteCustomer(id) {
  await apiRequest('DELETE', `/customers/${id}`);
  await loadCustomers();
}

document.getElementById('custReset').addEventListener('click', () => {
  document.getElementById('customerForm').reset();
  document.getElementById('customerId').value = '';
});

document.getElementById('customerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('customerId').value;
  const payload = {
    name: document.getElementById('custName').value,
    email: document.getElementById('custEmail').value,
    phone: document.getElementById('custPhone').value,
    address: document.getElementById('custAddress').value,
  };
  try {
    if (id) {
      await apiRequest('PUT', `/customers/${id}`, payload);
    } else {
      await apiRequest('POST', '/customers', payload);
    }
    document.getElementById('customerForm').reset();
    document.getElementById('customerId').value = '';
    await loadCustomers();
  } catch (err) {
    alert(err.message);
  }
});

// ---------------- EMPLOYEES ----------------
async function loadEmployees() {
  const list = await apiRequest('GET', '/employees');
  const tbody = document.getElementById('employeesTable');
  tbody.innerHTML = list.map((emp) => `
    <tr>
      <td>${escapeHtml(emp.name)}</td>
      <td>${escapeHtml(emp.role)}</td>
      <td>${escapeHtml(emp.department || '-')}</td>
      <td>
        <button class="btn-secondary btn-sm" onclick='editEmployee(${JSON.stringify(emp)})'>Edit</button>
        <button class="btn-danger btn-sm" onclick="deleteEmployee('${emp._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

function editEmployee(emp) {
  document.getElementById('employeeId').value = emp._id;
  document.getElementById('empName').value = emp.name;
  document.getElementById('empEmail').value = emp.email;
  document.getElementById('empRole').value = emp.role;
  document.getElementById('empDept').value = emp.department || '';
  document.getElementById('empSalary').value = emp.salary || 0;
}

async function deleteEmployee(id) {
  await apiRequest('DELETE', `/employees/${id}`);
  await loadEmployees();
}

document.getElementById('empReset').addEventListener('click', () => {
  document.getElementById('employeeForm').reset();
  document.getElementById('employeeId').value = '';
});

document.getElementById('employeeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('employeeId').value;
  const payload = {
    name: document.getElementById('empName').value,
    email: document.getElementById('empEmail').value,
    role: document.getElementById('empRole').value,
    department: document.getElementById('empDept').value,
    salary: Number(document.getElementById('empSalary').value || 0),
  };
  try {
    if (id) {
      await apiRequest('PUT', `/employees/${id}`, payload);
    } else {
      await apiRequest('POST', '/employees', payload);
    }
    document.getElementById('employeeForm').reset();
    document.getElementById('employeeId').value = '';
    await loadEmployees();
  } catch (err) {
    alert(err.message);
  }
});

// ---------------- PRODUCTS ----------------
async function loadProducts() {
  const list = await apiRequest('GET', '/products');
  cachedProducts = list;
  const tbody = document.getElementById('productsTable');
  tbody.innerHTML = list.map((p) => `
    <tr>
      <td><code>${escapeHtml(p.sku)}</code></td>
      <td>${escapeHtml(p.name)}</td>
      <td>$${Number(p.price).toFixed(2)}</td>
      <td>${p.stock}</td>
      <td>
        <button class="btn-secondary btn-sm" onclick="adjustStock('${p._id}', 5)">+5 Stock</button>
        <button class="btn-secondary btn-sm" onclick='editProduct(${JSON.stringify(p)})'>Edit</button>
        <button class="btn-danger btn-sm" onclick="deleteProduct('${p._id}')">Delete</button>
      </td>
    </tr>
  `).join('');
  refreshOrderProductSelects();
}

async function adjustStock(id, delta) {
  try {
    await apiRequest('PATCH', `/products/${id}/inventory`, { delta });
    await loadProducts();
  } catch (err) {
    alert(err.message);
  }
}

function editProduct(p) {
  document.getElementById('productId').value = p._id;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodSku').value = p.sku;
  document.getElementById('prodCategory').value = p.category || '';
  document.getElementById('prodPrice').value = p.price;
  document.getElementById('prodStock').value = p.stock;
  document.getElementById('prodDesc').value = p.description || '';
}

async function deleteProduct(id) {
  await apiRequest('DELETE', `/products/${id}`);
  await loadProducts();
}

document.getElementById('prodReset').addEventListener('click', () => {
  document.getElementById('productForm').reset();
  document.getElementById('productId').value = '';
});

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('productId').value;
  const payload = {
    name: document.getElementById('prodName').value,
    sku: document.getElementById('prodSku').value,
    category: document.getElementById('prodCategory').value,
    price: Number(document.getElementById('prodPrice').value),
    stock: Number(document.getElementById('prodStock').value),
    description: document.getElementById('prodDesc').value,
  };
  try {
    if (id) {
      await apiRequest('PUT', `/products/${id}`, payload);
    } else {
      await apiRequest('POST', '/products', payload);
    }
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    await loadProducts();
  } catch (err) {
    alert(err.message);
  }
});

// ---------------- ORDERS ----------------
function populateOrderCustomerSelect() {
  const select = document.getElementById('orderCustomer');
  if (!select) return;
  select.innerHTML = cachedCustomers.length
    ? cachedCustomers.map((c) => `<option value="${c._id}">${escapeHtml(c.name)} (${escapeHtml(c.email)})</option>`).join('')
    : '<option value="">No customers yet</option>';
}

function addOrderItemRow() {
  const container = document.getElementById('orderItemsContainer');
  const row = document.createElement('div');
  row.className = 'order-item-row';
  row.innerHTML = `
    <select class="order-prod-select" required></select>
    <input type="number" class="order-qty-input" min="1" value="1" required />
    <button type="button" class="btn-danger btn-sm" onclick="this.parentElement.remove()">X</button>
  `;
  container.appendChild(row);
  refreshOrderProductSelects();
}

function refreshOrderProductSelects() {
  const options = cachedProducts.length
    ? cachedProducts.map((p) => `<option value="${p._id}">${escapeHtml(p.name)} ($${p.price}, stock: ${p.stock})</option>`).join('')
    : '<option value="">No products yet</option>';
  document.querySelectorAll('.order-prod-select').forEach((sel) => {
    const prev = sel.value;
    sel.innerHTML = options;
    if (prev) sel.value = prev;
  });
}

async function loadOrders() {
  const list = await apiRequest('GET', '/orders');
  const tbody = document.getElementById('ordersTable');
  tbody.innerHTML = list.map((o) => {
    const custName = o.customer ? o.customer.name : 'Unknown';
    const itemSummary = (o.items || []).map((i) => `${i.productName} x${i.quantity}`).join(', ');
    return `
      <tr>
        <td>${escapeHtml(custName)}</td>
        <td>${escapeHtml(itemSummary)}</td>
        <td><strong>$${Number(o.totalAmount).toFixed(2)}</strong></td>
        <td>
          <select class="btn-sm" onchange="updateOrderStatus('${o._id}', this.value)">
            ${['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) =>
              `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`
            ).join('')}
          </select>
        </td>
        <td>
          <button class="btn-secondary btn-sm" onclick="viewOrder('${o._id}')">View</button>
          <button class="btn-danger btn-sm" onclick="deleteOrder('${o._id}')">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function viewOrder(id) {
  await apiRequest('GET', `/orders/${id}`);
}

async function updateOrderStatus(id, status) {
  await apiRequest('PATCH', `/orders/${id}/status`, { status });
  await loadOrders();
}

async function deleteOrder(id) {
  await apiRequest('DELETE', `/orders/${id}`);
  await loadOrders();
}

document.getElementById('orderForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const customerId = document.getElementById('orderCustomer').value;
  const rows = document.querySelectorAll('#orderItemsContainer .order-item-row');
  const items = Array.from(rows).map((row) => ({
    productId: row.querySelector('.order-prod-select').value,
    quantity: Number(row.querySelector('.order-qty-input').value),
  }));
  const notes = document.getElementById('orderNotes').value;
  try {
    await apiRequest('POST', '/orders', { customerId, items, notes });
    document.getElementById('orderNotes').value = '';
    await Promise.all([loadOrders(), loadProducts()]);
  } catch (err) {
    alert(err.message);
  }
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Initial bootstrap
(async function init() {
  await checkHealth();
  await Promise.all([loadCustomers(), loadEmployees(), loadProducts(), loadOrders()]);
  addOrderItemRow();
})();
