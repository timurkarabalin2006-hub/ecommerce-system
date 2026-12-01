import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const readPngDataUri = (rel) =>
  `data:image/png;base64,${fs.readFileSync(path.join(root, rel)).toString('base64')}`;
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const umlImg = `<img src="${readPngDataUri('docs/diagrams/uml-deployment.png')}" alt="UML Deployment Diagram" style="max-width:100%;height:auto;" />`;
const docModelImg = `<img src="${readPngDataUri('docs/diagrams/mongodb-document-model.png')}" alt="MongoDB Document Model Diagram" style="max-width:100%;height:auto;" />`;

const codeFiles = [
  'server.js',
  'config/db.js',
  'utils/handleError.js',
  'models/Customer.js',
  'models/Employee.js',
  'models/Product.js',
  'models/Order.js',
  'routes/customerRoutes.js',
  'routes/employeeRoutes.js',
  'routes/productRoutes.js',
  'routes/orderRoutes.js',
];

const annexHtml = codeFiles
  .map(
    (file) => `
    <div class="code-block">
      <h4>${file}</h4>
      <pre><code>${esc(read(file))}</code></pre>
    </div>`
  )
  .join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Assignment 2 Report — Timur Karabalin</title>
  <style>
    @page { size: A4; margin: 18mm 16mm; }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #1f2937;
      line-height: 1.52;
      font-size: 10.5pt;
      margin: 0;
    }
    .cover {
      height: 92vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border: 2px solid #1e3a8a;
      border-radius: 10px;
      padding: 48px;
      background: linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%);
      page-break-after: always;
    }
    .cover .tag {
      font-size: 11pt;
      font-weight: 700;
      color: #2563eb;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      margin-bottom: 14px;
    }
    .cover h1 {
      font-size: 24pt;
      color: #0f172a;
      margin: 0 0 12px;
      line-height: 1.25;
    }
    .cover .subtitle {
      font-size: 13pt;
      color: #475569;
      margin-bottom: 36px;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 24px;
      background: #ffffff;
      border-radius: 8px;
      overflow: hidden;
    }
    .meta-table th, .meta-table td {
      padding: 10px 14px;
      border: 1px solid #cbd5e1;
      text-align: left;
      font-size: 10.5pt;
    }
    .meta-table th {
      background: #1e3a8a;
      color: #ffffff;
      width: 34%;
    }
    h2 {
      color: #1e3a8a;
      border-bottom: 2px solid #dbeafe;
      padding-bottom: 4px;
      margin-top: 22px;
      font-size: 14pt;
      page-break-after: avoid;
    }
    h3 {
      color: #0f172a;
      margin-top: 14px;
      margin-bottom: 6px;
      font-size: 11.5pt;
      page-break-after: avoid;
    }
    p, li { margin-bottom: 6px; }
    ul { padding-left: 20px; }
    table.api-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 16px;
      font-size: 9.2pt;
    }
    table.api-table th, table.api-table td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: left;
    }
    table.api-table th {
      background: #f1f5f9;
      color: #0f172a;
    }
    code {
      font-family: Consolas, "Courier New", monospace;
      background: #f1f5f9;
      padding: 1px 4px;
      border-radius: 3px;
      font-size: 9pt;
    }
    .diagram-box {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 10px;
      margin: 12px 0;
      text-align: center;
      background: #ffffff;
      page-break-inside: avoid;
    }
    .diagram-box svg {
      max-width: 100%;
      height: auto;
    }
    .page-break { page-break-before: always; }
    .code-block {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }
    .code-block h4 {
      margin: 0 0 4px;
      font-size: 10pt;
      color: #1e3a8a;
      font-family: Consolas, monospace;
    }
    .code-block pre {
      margin: 0;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px 10px;
      font-size: 7.8pt;
      line-height: 1.35;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .code-block pre code {
      background: transparent;
      padding: 0;
      font-size: inherit;
    }
  </style>
</head>
<body>

  <!-- COVER PAGE -->
  <section class="cover">
    <div class="tag">Assignment 2 — Technical Report</div>
    <h1>Web Service Development for E-Commerce System</h1>
    <div class="subtitle">RESTful Backend Architecture Using Node.js, Express, and MongoDB</div>
    <table class="meta-table">
      <tr><th>Student Full Name</th><td>Timur Karabalin</td></tr>
      <tr><th>Student ID</th><td>10624213</td></tr>
      <tr><th>Course Name</th><td>Information and Communication Technologies</td></tr>
      <tr><th>Date of Submission</th><td>December 1, 2026</td></tr>
      <tr><th>Git Repository</th><td>https://github.com/timurkarabalin2006-hub/ecommerce-system</td></tr>
    </table>
  </section>

  <!-- 1. OBJECTIVE -->
  <h2>1. Objective</h2>
  <p>
    The objective of this project is to design, implement, and test a RESTful e-commerce web service using
    <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MongoDB</strong> (via the Mongoose ODM).
    The service exposes JSON-based HTTP endpoints to manage customers, employees and their roles, products and
    inventory levels, and customer orders with automated server-side total calculation and stock deduction.
    A lightweight browser-based testing interface and an automated Node.js API test script are included to
    verify correctness across all operations.
  </p>

  <!-- 2. REQUIREMENT ANALYSIS -->
  <h2>2. Requirement Analysis</h2>
  <h3>2.1 Functional Requirements</h3>
  <ul>
    <li><strong>Customer Management:</strong> Create, list, view by ID, update, and delete customer records with email uniqueness validation.</li>
    <li><strong>Employee Management:</strong> Create, list (with optional role filtering), view, update, delete employees, and update employee roles/departments.</li>
    <li><strong>Product &amp; Inventory Management:</strong> Add new products with unique SKUs, list/filter products, update product details, adjust inventory stock levels, and remove products.</li>
    <li><strong>Order Management &amp; Placement:</strong> Place new orders linked to an existing customer and one or more products; validate available stock, deduct ordered quantities from product inventory, compute line-item subtotals and overall <code>totalAmount</code> on the server, view order details, update order status, and delete orders.</li>
    <li><strong>Testing Interface:</strong> Provide a web UI (<code>public/index.html</code>) and an automated REST client test suite (<code>tests/api-test.mjs</code>) to exercise all endpoints.</li>
  </ul>
  <h3>2.2 Non-Functional Requirements</h3>
  <ul>
    <li><strong>Data Format &amp; Protocol:</strong> All API requests and responses use JSON over HTTP with appropriate status codes (<code>200</code>, <code>201</code>, <code>400</code>, <code>404</code>, <code>409</code>, <code>500</code>).</li>
    <li><strong>Persistence:</strong> All entities are persisted in MongoDB (<code>ecommerce_db</code>) using structured Mongoose schemas.</li>
    <li><strong>Maintainability:</strong> Modular separation between configuration (<code>config/</code>), data models (<code>models/</code>), route controllers (<code>routes/</code>), shared error handling (<code>utils/</code>), and frontend assets (<code>public/</code>).</li>
  </ul>

  <!-- 3. UML DEPLOYMENT DIAGRAM -->
  <h2>3. UML Deployment Diagram</h2>
  <p>
    The deployment architecture consists of three logical execution nodes: the <strong>Client Workstation</strong>
    (running the browser-based test console or automated REST clients), the <strong>Node.js v22 Application Server</strong>
    listening on port <code>3000</code>, and the <strong>MongoDB Atlas Cloud Database (M0 Cluster)</strong> accessed over TLS via <code>mongodb+srv://</code>.
  </p>
  <div class="diagram-box">${umlImg}</div>

  <!-- 4. MONGODB DOCUMENT MODEL -->
  <div class="page-break"></div>
  <h2>4. MongoDB Document Model</h2>
  <p>
    The database <code>ecommerce_db</code> contains four collections: <code>customers</code>, <code>employees</code>,
    <code>products</code>, and <code>orders</code>. The <code>orders</code> collection uses a hybrid referencing and
    embedding strategy: it references <code>customers</code> via <code>ObjectId</code> and embeds an array of
    <code>OrderItem</code> subdocuments, each referencing a <code>Product</code> while capturing a point-in-time snapshot
    of <code>productName</code> and <code>unitPrice</code> so historical order totals remain accurate even if catalog prices change.
  </p>
  <div class="diagram-box">${docModelImg}</div>

  <!-- 5. API ENDPOINTS -->
  <h2>5. Description of API Endpoints</h2>
  <table class="api-table">
    <thead>
      <tr><th>Method</th><th>Endpoint</th><th>Description</th><th>Status Codes</th></tr>
    </thead>
    <tbody>
      <tr><td>GET</td><td><code>/api/health</code></td><td>Health check returning service status and timestamp</td><td>200</td></tr>
      <tr><td>GET</td><td><code>/api/customers</code></td><td>List all customers sorted by creation date</td><td>200, 500</td></tr>
      <tr><td>GET</td><td><code>/api/customers/:id</code></td><td>Retrieve a single customer record by ID</td><td>200, 400, 404</td></tr>
      <tr><td>POST</td><td><code>/api/customers</code></td><td>Create a new customer record</td><td>201, 400, 409</td></tr>
      <tr><td>PUT</td><td><code>/api/customers/:id</code></td><td>Update customer contact/address fields</td><td>200, 400, 404, 409</td></tr>
      <tr><td>DELETE</td><td><code>/api/customers/:id</code></td><td>Delete a customer record</td><td>200, 400, 404</td></tr>
      <tr><td>GET</td><td><code>/api/employees</code></td><td>List employees (optional <code>?role=</code> filter)</td><td>200, 500</td></tr>
      <tr><td>POST</td><td><code>/api/employees</code></td><td>Add a new employee with role and department</td><td>201, 400, 409</td></tr>
      <tr><td>PUT</td><td><code>/api/employees/:id</code></td><td>Update full employee details</td><td>200, 400, 404</td></tr>
      <tr><td>PATCH</td><td><code>/api/employees/:id/role</code></td><td>Update employee role, department, or active flag</td><td>200, 400, 404</td></tr>
      <tr><td>DELETE</td><td><code>/api/employees/:id</code></td><td>Remove an employee record</td><td>200, 400, 404</td></tr>
      <tr><td>GET</td><td><code>/api/products</code></td><td>List products (optional <code>?category=</code> filter)</td><td>200, 500</td></tr>
      <tr><td>POST</td><td><code>/api/products</code></td><td>Add a new product to the catalog</td><td>201, 400, 409</td></tr>
      <tr><td>PUT</td><td><code>/api/products/:id</code></td><td>Update product information</td><td>200, 400, 404</td></tr>
      <tr><td>PATCH</td><td><code>/api/products/:id/inventory</code></td><td>Set exact <code>stock</code> or adjust by <code>delta</code></td><td>200, 400, 404</td></tr>
      <tr><td>DELETE</td><td><code>/api/products/:id</code></td><td>Delete a product from the catalog</td><td>200, 400, 404</td></tr>
      <tr><td>GET</td><td><code>/api/orders</code></td><td>List all orders with populated customer &amp; product data</td><td>200, 500</td></tr>
      <tr><td>GET</td><td><code>/api/orders/:id</code></td><td>View detailed order breakdown and total amount</td><td>200, 400, 404</td></tr>
      <tr><td>POST</td><td><code>/api/orders</code></td><td>Place order: verify customer/stock, deduct inventory, compute total</td><td>201, 400, 404</td></tr>
      <tr><td>PATCH</td><td><code>/api/orders/:id/status</code></td><td>Update order lifecycle status</td><td>200, 400, 404</td></tr>
      <tr><td>DELETE</td><td><code>/api/orders/:id</code></td><td>Delete an order record</td><td>200, 400, 404</td></tr>
    </tbody>
  </table>

  <!-- 6. DESIGN & IMPLEMENTATION NOTES -->
  <h2>6. Design and Implementation Notes</h2>
  <ul>
    <li><strong>Server-Side Order Calculation &amp; Stock Integrity:</strong> In <code>routes/orderRoutes.js</code>, <code>POST /api/orders</code> validates the customer and checks every requested product's stock <em>before</em> deducting any inventory. Line-item subtotals and <code>totalAmount</code> are calculated strictly on the server using catalog prices to prevent client-side tampering.</li>
    <li><strong>Centralized Error Handling:</strong> <code>utils/handleError.js</code> maps Mongoose <code>ValidationError</code> and <code>CastError</code> to HTTP <code>400</code>, duplicate key errors (code <code>11000</code> on unique emails/SKUs) to HTTP <code>409</code>, and unexpected failures to HTTP <code>500</code>.</li>
    <li><strong>Frontend Testing Console:</strong> <code>public/index.html</code> and <code>public/app.js</code> provide a single-page interface with tabs for Customers, Employees, Products, and Orders, plus a live JSON response inspector showing the HTTP method, URL, status code, and payload.</li>
    <li><strong>Automated Verification:</strong> Running <code>npm test</code> (<code>tests/api-test.mjs</code>) against the live Express + MongoDB instance executed 14 end-to-end assertions (CRUD, role updates, inventory adjustment, order placement, stock deduction, insufficient-stock <code>400</code> rejection, and <code>404</code> verification after deletion), all passing.</li>
  </ul>

  <!-- 7. CONCLUSION -->
  <h2>7. Conclusion</h2>
  <p>
    The implemented Node.js and MongoDB e-commerce web service fulfills all functional and architectural requirements
    of Assignment 2. Separating Mongoose schemas, Express route handlers, centralized error mapping, and the static
    testing UI yields a clean, maintainable codebase that accurately models e-commerce workflows—particularly
    linking customers and products into orders with reliable server-side total calculation and inventory updates.
  </p>

  <!-- 8. ANNEX: SOURCE CODE -->
  <div class="page-break"></div>
  <h2>8. Annex — Git Repository &amp; Source Code</h2>
  <p><strong>Git Repository:</strong> <code>https://github.com/timurkarabalin2006-hub/ecommerce-system</code></p>
  ${annexHtml}

</body>
</html>`;

fs.writeFileSync(path.join(root, 'docs/report.html'), html, 'utf8');
console.log('Generated docs/report.html');
