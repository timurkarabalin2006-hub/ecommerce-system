import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const readImgDataUri = (rel, mime = 'image/jpeg') =>
  `data:${mime};base64,${fs.readFileSync(path.join(root, rel)).toString('base64')}`;
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const umlImg = `<img src="${readImgDataUri('docs/diagrams/uml-deployment-final.jpg', 'image/jpeg')}" alt="UML Deployment Diagram" />`;
const docModelImg = `<img src="${readImgDataUri('docs/diagrams/mongodb-document-model-final.jpg', 'image/jpeg')}" alt="MongoDB Document Model Diagram" />`;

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
    (file, idx) => `
    <div class="code-section">
      <h4>${idx + 1}. ${file}</h4>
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
    @page {
      size: A4;
      margin: 20mm 18mm 20mm 18mm;
      @bottom-right {
        content: counter(page);
        font-family: "Segoe UI", Arial, sans-serif;
        font-size: 9pt;
        color: #64748b;
      }
    }
    @page :first {
      @bottom-right { content: normal; }
    }
    * { box-sizing: border-box; }
    body {
      font-family: "Segoe UI", Arial, sans-serif;
      color: #1e293b;
      line-height: 1.55;
      font-size: 10pt;
      margin: 0;
    }

    /* COVER PAGE (Kozybayev University clean layout) */
    .cover {
      height: 92vh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 10mm 0 6mm 0;
      page-break-after: always;
    }
    .uni-header .uni-name {
      font-size: 12pt;
      font-weight: 700;
      color: #1e3a8a;
      letter-spacing: 0.4px;
    }
    .uni-header .dept-name {
      font-size: 9.5pt;
      color: #64748b;
      margin-top: 2px;
    }
    .title-block {
      margin: auto 0;
    }
    .title-block .label {
      font-size: 8.5pt;
      font-weight: 700;
      color: #15803d;
      letter-spacing: 1px;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .title-block h1 {
      font-size: 24pt;
      font-weight: 700;
      color: #1e3a8a;
      line-height: 1.25;
      margin: 0;
      max-width: 92%;
    }
    .student-block {
      border-top: 1px solid #cbd5e1;
      padding-top: 14px;
    }
    .student-block .st-heading {
      font-size: 9pt;
      font-weight: 700;
      color: #1e3a8a;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .meta-table {
      border-collapse: collapse;
      width: 100%;
    }
    .meta-table td {
      padding: 3.5px 0;
      font-size: 9.5pt;
      vertical-align: top;
    }
    .meta-table td.key {
      width: 155px;
      font-weight: 600;
      color: #1e3a8a;
    }
    .meta-table td.val {
      color: #334155;
    }

    /* SECTION HEADINGS */
    h1.study-title {
      font-size: 17pt;
      color: #1e3a8a;
      margin: 0 0 14px 0;
      font-weight: 700;
    }
    h2 {
      font-size: 12pt;
      color: #1e3a8a;
      margin: 18px 0 8px 0;
      font-weight: 700;
      page-break-after: avoid;
    }
    h3.green-sub {
      font-size: 10pt;
      color: #15803d;
      margin: 12px 0 8px 0;
      font-weight: 700;
      page-break-after: avoid;
    }
    p { margin: 0 0 8px 0; text-align: left; }
    ul { margin: 4px 0 10px 0; padding-left: 18px; }
    li { margin-bottom: 5px; }

    code {
      font-family: Consolas, "Courier New", monospace;
      color: #1e3a8a;
      font-size: 9pt;
    }

    /* ACADEMIC MINIMALIST TABLES */
    table.clean-table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 14px 0;
      font-size: 8.8pt;
      border-top: 1.8px solid #1e3a8a;
      border-bottom: 1.8px solid #1e3a8a;
    }
    table.clean-table th {
      text-align: left;
      padding: 7px 6px;
      color: #1e3a8a;
      font-weight: 700;
      border-bottom: 1.2px solid #1e3a8a;
    }
    table.clean-table td {
      padding: 6px 6px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: top;
      color: #334155;
    }
    table.clean-table tr:last-child td {
      border-bottom: none;
    }
    table.clean-table td.first-col {
      color: #1e3a8a;
      font-weight: 600;
      white-space: nowrap;
    }

    /* DARK DRAW.IO FIGURES */
    .figure-wrap {
      margin: 10px 0 14px 0;
      text-align: center;
      page-break-inside: avoid;
    }
    .figure-wrap img {
      max-width: 100%;
      height: auto;
      border-radius: 3px;
    }
    .figure-caption {
      font-size: 8.8pt;
      font-style: italic;
      color: #475569;
      margin-top: 6px;
      text-align: center;
    }

    /* SOURCE CODE ANNEX (clean white, green headings) */
    .code-section {
      margin-bottom: 14px;
    }
    .code-section h4 {
      margin: 10px 0 4px 0;
      font-size: 9.8pt;
      color: #15803d;
      font-weight: 700;
      page-break-after: avoid;
    }
    .code-section pre {
      margin: 0;
      padding: 0;
      font-family: Consolas, "Courier New", monospace;
      font-size: 7.8pt;
      line-height: 1.38;
      color: #1e293b;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .code-section pre code {
      color: inherit;
      font-size: inherit;
    }
    .conclusion-divider {
      border-top: 1px solid #cbd5e1;
      margin-top: 18px;
      padding-top: 10px;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER PAGE -->
  <section class="cover">
    <div class="uni-header">
      <div class="uni-name">KOZYBAYEV UNIVERSITY</div>
      <div class="dept-name">Department of Information and Communication Technologies</div>
    </div>

    <div class="title-block">
      <div class="label">TITLE OF THE REPORT</div>
      <h1>Design and Implementation of a Web-Based E-Commerce Service using Node.js and MongoDB</h1>
    </div>

    <div class="student-block">
      <div class="st-heading">STUDENT INFORMATION</div>
      <table class="meta-table">
        <tr><td class="key">Full Name:</td><td class="val">Timur Karabalin</td></tr>
        <tr><td class="key">Student ID:</td><td class="val">10624213</td></tr>
        <tr><td class="key">Course Name:</td><td class="val">Information and Communication Technologies</td></tr>
        <tr><td class="key">Date of Submission:</td><td class="val">December 1, 2026</td></tr>
        <tr><td class="key">Git Repository:</td><td class="val">https://github.com/timurkarabalin2006-hub/ecommerce-system</td></tr>
      </table>
    </div>
  </section>

  <!-- STUDY EXPLANATION -->
  <h1 class="study-title">Study Explanation</h1>

  <h2>2.1 Objective</h2>
  <p>
    The objective of this study is to design and develop a web-based e-commerce RESTful service using
    <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MongoDB Atlas</strong> (via the Mongoose ODM).
    The backend exposes JSON-formatted HTTP endpoints to manage customers, employees and their roles, products
    and inventory stock, and customer orders with automated server-side total calculation and stock deduction.
    A browser-based testing interface and an automated Node.js API test script are included to verify all services.
  </p>

  <h2>2.2 Requirement Analysis</h2>
  <p>
    An analysis of the assignment requirements identifies four core functional areas: managing customers, managing
    employees and their roles, managing products and inventory, and placing/viewing orders linked to customers and products.
  </p>

  <h3 class="green-sub">Identified Collections, Fields, and Operations</h3>
  <table class="clean-table">
    <thead>
      <tr>
        <th>Collection / Model</th>
        <th>Role</th>
        <th>Key Fields</th>
        <th>API Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="first-col">Customer</td>
        <td>Customer Entity</td>
        <td><code>name, email, phone, address</code></td>
        <td>Add, list, view, update, delete</td>
      </tr>
      <tr>
        <td class="first-col">Employee</td>
        <td>Staff &amp; Roles</td>
        <td><code>name, email, role, department, salary, isActive</code></td>
        <td>Add, list, view, update, role patch, delete</td>
      </tr>
      <tr>
        <td class="first-col">Product</td>
        <td>Catalog &amp; Stock</td>
        <td><code>name, sku, category, price, stock, description</code></td>
        <td>Add, list, view, update, inventory patch, delete</td>
      </tr>
      <tr>
        <td class="first-col">OrderItem</td>
        <td>Embedded Subdoc</td>
        <td><code>product, productName, quantity, unitPrice, subtotal</code></td>
        <td>Snapshot price &amp; subtotal per line item</td>
      </tr>
      <tr>
        <td class="first-col">Order</td>
        <td>Customer Order</td>
        <td><code>customer, items[], totalAmount, status, notes</code></td>
        <td>Place order, list, view, update status, delete</td>
      </tr>
    </tbody>
  </table>

  <h3 class="green-sub">System Operations</h3>
  <ul>
    <li><strong>Customer &amp; Employee Management:</strong> Adding, viewing, updating, and deleting customer and employee records, with role-based filtering and role updates for employees.</li>
    <li><strong>Product &amp; Inventory Management:</strong> Adding products with unique SKUs, adjusting stock levels via exact value or delta, and removing products.</li>
    <li><strong>Order Placement:</strong> Associating orders with an existing customer and products, validating available stock, deducting inventory, and calculating line-item subtotals and <code>totalAmount</code> on the server.</li>
  </ul>

  <h2>2.3 UML Deployment Diagram</h2>
  <p>
    The UML deployment diagram below illustrates the three-tier runtime architecture: the Client Workstation
    (web browser testing UI and REST test scripts), the Node.js v22 Express Server on port <code>3000</code>,
    and the MongoDB Atlas (M0) cloud cluster accessed over TLS via <code>mongodb+srv://</code>.
  </p>
  <div class="figure-wrap">
    ${umlImg}
    <div class="figure-caption">Figure 1: UML Deployment Diagram of the E-Commerce Web Service (designed in draw.io).</div>
  </div>

  <h2>2.4 MongoDB Document Model</h2>
  <p>
    The document model in <code>ecommerce_db</code> uses four collections. The <code>orders</code> collection
    references <code>customers</code> via <code>ObjectId</code> (<code>N : 1</code>) and embeds an array of
    <code>OrderItem</code> subdocuments referencing <code>products</code> (<code>N : M</code>) while storing
    a point-in-time snapshot of <code>productName</code> and <code>unitPrice</code>.
  </p>
  <div class="figure-wrap">
    ${docModelImg}
    <div class="figure-caption">Figure 2: MongoDB Document Model of the E-Commerce Web Service (designed in draw.io).</div>
  </div>

  <h2>2.5 Description of API Endpoints</h2>
  <table class="clean-table">
    <thead>
      <tr>
        <th>Method</th>
        <th>Endpoint</th>
        <th>Description</th>
        <th>Status Codes</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="first-col">GET</td><td><code>/api/health</code></td><td>Health check returning service status</td><td>200</td></tr>
      <tr><td class="first-col">GET / POST</td><td><code>/api/customers</code></td><td>List all customers or add a new customer</td><td>200, 201, 400, 409</td></tr>
      <tr><td class="first-col">GET / PUT / DELETE</td><td><code>/api/customers/:id</code></td><td>View, update, or delete a customer by ID</td><td>200, 400, 404</td></tr>
      <tr><td class="first-col">GET / POST</td><td><code>/api/employees</code></td><td>List employees (optional <code>?role=</code>) or add employee</td><td>200, 201, 400, 409</td></tr>
      <tr><td class="first-col">GET / PUT / PATCH / DELETE</td><td><code>/api/employees/:id[/role]</code></td><td>View, update employee, change role, or delete</td><td>200, 400, 404</td></tr>
      <tr><td class="first-col">GET / POST</td><td><code>/api/products</code></td><td>List products (optional <code>?category=</code>) or add product</td><td>200, 201, 400, 409</td></tr>
      <tr><td class="first-col">GET / PUT / PATCH / DELETE</td><td><code>/api/products/:id[/inventory]</code></td><td>View, update product, adjust stock, or remove product</td><td>200, 400, 404</td></tr>
      <tr><td class="first-col">GET / POST</td><td><code>/api/orders</code></td><td>List all orders or place a new order</td><td>200, 201, 400, 404</td></tr>
      <tr><td class="first-col">GET / PATCH / DELETE</td><td><code>/api/orders/:id[/status]</code></td><td>View order details, update status, or delete</td><td>200, 400, 404</td></tr>
    </tbody>
  </table>

  <h2>2.6 Design and Implementation Notes</h2>
  <ul>
    <li><strong>Modular Architecture:</strong> Source files are organized into <code>config/</code>, <code>models/</code>, <code>routes/</code>, <code>utils/</code>, <code>public/</code>, and <code>tests/</code>.</li>
    <li><strong>Server-Side Order Validation:</strong> <code>POST /api/orders</code> verifies customer existence and stock availability for every item <em>before</em> deducting inventory, and computes <code>totalAmount</code> on the server.</li>
    <li><strong>Centralized Error Mapping:</strong> <code>utils/handleError.js</code> maps Mongoose <code>ValidationError</code> and <code>CastError</code> to HTTP <code>400</code>, duplicate keys (<code>11000</code>) to <code>409</code>, and unexpected errors to <code>500</code>.</li>
    <li><strong>REST API Testing:</strong> Verified via the web UI (<code>http://localhost:3000</code>) and automated <code>tests/api-test.mjs</code> (14/14 assertions passing against MongoDB Atlas).</li>
  </ul>

  <h2>2.7 Git Repository</h2>
  <p>
    The complete source code—including the Node.js/Express backend, Mongoose schemas, REST API routes,
    web testing interface (<code>public/</code>), automated API tests (<code>tests/api-test.mjs</code>),
    and draw.io diagrams—is hosted in the following Git repository:
  </p>
  <p><strong>Git Repository:</strong> <code>https://github.com/timurkarabalin2006-hub/ecommerce-system</code></p>

  <div class="conclusion-divider">
    <h2>2.8 Conclusion</h2>
    <p>
      This study successfully designed and implemented a RESTful e-commerce web service using Node.js, Express,
      and MongoDB Atlas. Separating Mongoose schemas, Express route handlers, centralized error mapping, and the
      browser testing UI results in a clean, maintainable backend that fulfills all functional and architectural
      requirements of Assignment 2.
    </p>
  </div>

</body>
</html>`;

fs.writeFileSync(path.join(root, 'docs/report.html'), html, 'utf8');
console.log('Generated docs/report.html');
