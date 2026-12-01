import assert from 'node:assert/strict';

const BASE = 'http://localhost:3000/api';

async function request(method, path, body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body !== null) options.body = JSON.stringify(body);
  const res = await fetch(`${BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function runTests() {
  console.log('--- Starting E-Commerce REST API Tests ---\n');

  // 1. Health Check
  const health = await request('GET', '/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.status, 'ok');
  console.log('[PASS] GET /api/health -> 200');

  // 2. Customer CRUD
  const cCreate = await request('POST', '/customers', {
    name: 'Amina Serikova',
    email: `amina.${Date.now()}@example.com`,
    phone: '+7 701 123 4567',
    address: 'Astana, Kazakhstan',
  });
  assert.equal(cCreate.status, 201);
  const customerId = cCreate.data._id;
  console.log('[PASS] POST /api/customers -> 201');

  const cList = await request('GET', '/customers');
  assert.equal(cList.status, 200);
  assert.ok(Array.isArray(cList.data));
  console.log('[PASS] GET /api/customers -> 200');

  const cView = await request('GET', `/customers/${customerId}`);
  assert.equal(cView.status, 200);
  assert.equal(cView.data.name, 'Amina Serikova');
  console.log('[PASS] GET /api/customers/:id -> 200');

  const cUpdate = await request('PUT', `/customers/${customerId}`, {
    phone: '+7 702 999 0000',
  });
  assert.equal(cUpdate.status, 200);
  assert.equal(cUpdate.data.phone, '+7 702 999 0000');
  console.log('[PASS] PUT /api/customers/:id -> 200');

  // 3. Employee Management
  const eCreate = await request('POST', '/employees', {
    name: 'Daniyar Alimov',
    email: `daniyar.${Date.now()}@store.kz`,
    role: 'sales',
    department: 'Retail',
    salary: 2200,
  });
  assert.equal(eCreate.status, 201);
  const employeeId = eCreate.data._id;
  console.log('[PASS] POST /api/employees -> 201');

  const eRole = await request('PATCH', `/employees/${employeeId}/role`, {
    role: 'manager',
    department: 'Operations',
  });
  assert.equal(eRole.status, 200);
  assert.equal(eRole.data.role, 'manager');
  console.log('[PASS] PATCH /api/employees/:id/role -> 200');

  // 4. Product & Inventory Management
  const pCreate = await request('POST', '/products', {
    name: 'Mechanical Keyboard',
    sku: `KB-${Date.now()}`,
    category: 'Electronics',
    price: 85.5,
    stock: 10,
    description: 'RGB hot-swappable keyboard',
  });
  assert.equal(pCreate.status, 201);
  const productId = pCreate.data._id;
  console.log('[PASS] POST /api/products -> 201');

  const pInv = await request('PATCH', `/products/${productId}/inventory`, { delta: 5 });
  assert.equal(pInv.status, 200);
  assert.equal(pInv.data.stock, 15);
  console.log('[PASS] PATCH /api/products/:id/inventory -> 200 (stock=15)');

  // 5. Place Order & Total Calculation
  const oCreate = await request('POST', '/orders', {
    customerId,
    items: [{ productId, quantity: 3 }],
    notes: 'Express delivery',
  });
  assert.equal(oCreate.status, 201);
  assert.equal(oCreate.data.totalAmount, 256.5);
  const orderId = oCreate.data._id;
  console.log('[PASS] POST /api/orders -> 201 (totalAmount=256.5)');

  // Verify stock was deducted (15 - 3 = 12)
  const pAfterOrder = await request('GET', `/products/${productId}`);
  assert.equal(pAfterOrder.data.stock, 12);
  console.log('[PASS] Inventory deducted after order (stock=12)');

  // Verify insufficient stock returns 400
  const oFail = await request('POST', '/orders', {
    customerId,
    items: [{ productId, quantity: 999 }],
  });
  assert.equal(oFail.status, 400);
  console.log('[PASS] POST /api/orders with insufficient stock -> 400');

  // View Order Details & Update Status
  const oView = await request('GET', `/orders/${orderId}`);
  assert.equal(oView.status, 200);
  assert.equal(oView.data.customer._id, customerId);
  console.log('[PASS] GET /api/orders/:id -> 200');

  const oStatus = await request('PATCH', `/orders/${orderId}/status`, { status: 'shipped' });
  assert.equal(oStatus.status, 200);
  assert.equal(oStatus.data.status, 'shipped');
  console.log('[PASS] PATCH /api/orders/:id/status -> 200');

  // 6. Cleanup & 404 check
  assert.equal((await request('DELETE', `/orders/${orderId}`)).status, 200);
  assert.equal((await request('DELETE', `/products/${productId}`)).status, 200);
  assert.equal((await request('DELETE', `/employees/${employeeId}`)).status, 200);
  assert.equal((await request('DELETE', `/customers/${customerId}`)).status, 200);
  assert.equal((await request('GET', `/customers/${customerId}`)).status, 404);
  console.log('[PASS] DELETE resources & 404 verification');

  console.log('\nAll 14 REST API checks passed!');
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
