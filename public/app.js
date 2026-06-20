const { useState, useEffect } = React;
const { createElement: h } = React;
const API_BASE = '/';

const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Request failed');
  }
  if (response.status === 204) return null;
  return response.json();
};

const navItems = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'users', label: 'Users' },
  { key: 'products', label: 'Products' },
  { key: 'orders', label: 'Orders' },
];

const Button = ({ children, onClick, variant = 'primary', type = 'button' }) =>
  h('button', { type, className: `button ${variant}`, onClick }, children);

const PageHeader = ({ title, subtitle }) =>
  h('header', { className: 'page-header' },
    h('div', null,
      h('p', { className: 'eyebrow' }, 'Pastel Shop'),
      h('h1', null, title),
      h('p', null, subtitle)
    )
  );

const Dashboard = ({ onNavigate }) =>
  h('main', { className: 'dashboard-grid' },
    h('article', { className: 'hero-card' },
      h('h2', null, 'Manage Users'),
      h('p', null, 'Create, edit, and maintain your customer list in one place.'),
      h(Button, { variant: 'primary', onClick: () => onNavigate('users') }, 'Go to Users')
    ),
    h('article', { className: 'hero-card' },
      h('h2', null, 'Manage Products'),
      h('p', null, 'Keep your catalog fresh with product and pricing updates.'),
      h(Button, { variant: 'primary', onClick: () => onNavigate('products') }, 'Go to Products')
    ),
    h('article', { className: 'hero-card' },
      h('h2', null, 'Manage Orders'),
      h('p', null, 'Build orders from existing customers and products.'),
      h(Button, { variant: 'primary', onClick: () => onNavigate('orders') }, 'Go to Orders')
    )
  );

const ListCard = ({ items, renderItem, title, refresh }) =>
  h('section', { className: 'panel panel-list' },
    h('div', { className: 'panel-header' },
      h('div', null, h('h2', null, title)),
      h(Button, { variant: 'secondary', onClick: refresh }, 'Refresh')
    ),
    h('div', { className: 'list-card' },
      items.length === 0
        ? h('p', { className: 'empty-state' }, 'No items found yet.')
        : items.map(renderItem)
    )
  );

const Input = ({ label, ...props }) =>
  h('label', { className: 'field' },
    h('span', null, label),
    h('input', { className: 'field-input', ...props })
  );

const SelectField = ({ label, children, ...props }) =>
  h('label', { className: 'field' },
    h('span', null, label),
    h('select', { className: 'field-input', ...props }, children)
  );

const MultiSelectField = ({ label, children, ...props }) =>
  h('label', { className: 'field' },
    h('span', null, label),
    h('select', { className: 'field-input', multiple: true, ...props }, children)
  );

const UsersPage = ({ users, onRefresh, onSubmit, onEdit, onDelete, form, setForm }) =>
  h('main', { className: 'page-grid' },
    h('section', { className: 'panel panel-form' },
      h('div', { className: 'panel-title' },
        h('h2', null, form.id ? 'Edit User' : 'Add User')
      ),
      h('form', { className: 'form-card', onSubmit },
        h(Input, { label: 'Full name', value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }), required: true }),
        h(Input, { label: 'Email address', type: 'email', value: form.email, onChange: (e) => setForm({ ...form, email: e.target.value }), required: true }),
        h('div', { className: 'form-actions' },
          h(Button, { type: 'submit', variant: 'primary' }, form.id ? 'Update User' : 'Save User'),
          h(Button, { type: 'button', variant: 'secondary', onClick: () => setForm({ id: '', name: '', email: '' }) }, 'Cancel')
        )
      )
    ),
    h(ListCard, {
      title: 'Customers',
      items: users,
      refresh: onRefresh,
      renderItem: (user) =>
        h('div', { key: user.id, className: 'item-row' },
          h('div', null,
            h('p', { className: 'item-title' }, user.name),
            h('p', { className: 'item-meta' }, user.email)
          ),
          h('div', { className: 'item-actions' },
            h(Button, { variant: 'secondary', onClick: () => onEdit(user) }, 'Edit'),
            h(Button, { variant: 'secondary', onClick: () => onDelete(user.id) }, 'Delete')
          )
        )
    })
  );

const ProductsPage = ({ products, onRefresh, onSubmit, onEdit, onDelete, form, setForm }) =>
  h('main', { className: 'page-grid' },
    h('section', { className: 'panel panel-form' },
      h('div', { className: 'panel-title' },
        h('h2', null, form.id ? 'Edit Product' : 'Add Product')
      ),
      h('form', { className: 'form-card', onSubmit },
        h(Input, { label: 'Product name', value: form.name, onChange: (e) => setForm({ ...form, name: e.target.value }), required: true }),
        h(Input, { label: 'Description', value: form.description, onChange: (e) => setForm({ ...form, description: e.target.value }), required: true }),
        h(Input, { label: 'Price', type: 'number', min: '0', step: '0.01', value: form.price, onChange: (e) => setForm({ ...form, price: e.target.value }), required: true }),
        h('div', { className: 'form-actions' },
          h(Button, { type: 'submit', variant: 'primary' }, form.id ? 'Update Product' : 'Save Product'),
          h(Button, { type: 'button', variant: 'secondary', onClick: () => setForm({ id: '', name: '', description: '', price: '' }) }, 'Cancel')
        )
      )
    ),
    h(ListCard, {
      title: 'Catalog',
      items: products,
      refresh: onRefresh,
      renderItem: (product) =>
        h('div', { key: product.id, className: 'item-row' },
          h('div', null,
            h('p', { className: 'item-title' }, product.name),
            h('p', { className: 'item-meta' }, product.description),
            h('p', { className: 'item-meta accent' }, `$${product.price.toFixed(2)}`)
          ),
          h('div', { className: 'item-actions' },
            h(Button, { variant: 'secondary', onClick: () => onEdit(product) }, 'Edit'),
            h(Button, { variant: 'secondary', onClick: () => onDelete(product.id) }, 'Delete')
          )
        )
    })
  );

const OrdersPage = ({ orders, users, products, onRefresh, onSubmit, onEdit, onDelete, form, setForm }) =>
  h('main', { className: 'page-grid' },
    h('section', { className: 'panel panel-form' },
      h('div', { className: 'panel-title' },
        h('h2', null, form.id ? 'Edit Order' : 'Create Order')
      ),
      h('form', { className: 'form-card', onSubmit },
        h(SelectField, { label: 'Customer', value: form.userId, onChange: (e) => setForm({ ...form, userId: e.target.value }), required: true },
          h('option', { value: '' }, 'Select customer'),
          users.map((user) => h('option', { key: user.id, value: user.id }, user.name))
        ),
        h(MultiSelectField, { label: 'Products', value: form.productIds, onChange: (e) => setForm({ ...form, productIds: Array.from(e.target.selectedOptions).map((o) => o.value) }), required: true },
          products.map((product) => h('option', { key: product.id, value: product.id }, `${product.name} — $${product.price.toFixed(2)}`))
        ),
        h(Input, { label: 'Total', type: 'number', min: '0', step: '0.01', value: form.total, onChange: (e) => setForm({ ...form, total: e.target.value }), required: true }),
        h(SelectField, { label: 'Status', value: form.status, onChange: (e) => setForm({ ...form, status: e.target.value }) },
          h('option', { value: 'pending' }, 'Pending'),
          h('option', { value: 'processing' }, 'Processing'),
          h('option', { value: 'shipped' }, 'Shipped'),
          h('option', { value: 'delivered' }, 'Delivered')
        ),
        h('div', { className: 'form-actions' },
          h(Button, { type: 'submit', variant: 'primary' }, form.id ? 'Update Order' : 'Save Order'),
          h(Button, { type: 'button', variant: 'secondary', onClick: () => setForm({ id: '', userId: '', productIds: [], total: '', status: 'pending' }) }, 'Cancel')
        )
      )
    ),
    h(ListCard, {
      title: 'Orders',
      items: orders,
      refresh: onRefresh,
      renderItem: (order) =>
        h('div', { key: order.id, className: 'item-row' },
          h('div', null,
            h('p', { className: 'item-title' }, `Order ${order.id}`),
            h('p', { className: 'item-meta' }, `Customer: ${order.userId}`),
            h('p', { className: 'item-meta' }, `Products: ${order.productIds.join(', ')}`),
            h('p', { className: 'item-meta accent' }, `Total: $${order.total.toFixed(2)}`),
            h('p', { className: 'item-meta' }, `Status: ${order.status}`)
          ),
          h('div', { className: 'item-actions' },
            h(Button, { variant: 'secondary', onClick: () => onEdit(order) }, 'Edit'),
            h(Button, { variant: 'secondary', onClick: () => onDelete(order.id) }, 'Delete')
          )
        )
    })
  );

const App = () => {
  const [view, setView] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [userForm, setUserForm] = useState({ id: '', name: '', email: '' });
  const [productForm, setProductForm] = useState({ id: '', name: '', description: '', price: '' });
  const [orderForm, setOrderForm] = useState({ id: '', userId: '', productIds: [], total: '', status: 'pending' });

  const loadUsers = async () => {
    const data = await fetchJson(`${API_BASE}users`);
    setUsers(data);
  };

  const loadProducts = async () => {
    const data = await fetchJson(`${API_BASE}products`);
    setProducts(data);
  };

  const loadOrders = async () => {
    const data = await fetchJson(`${API_BASE}orders`);
    setOrders(data);
  };

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      await Promise.all([loadUsers(), loadProducts(), loadOrders()]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSubmitUser = async (event) => {
    event.preventDefault();
    const payload = { name: userForm.name.trim(), email: userForm.email.trim() };
    if (!payload.name || !payload.email) return;
    const method = userForm.id ? 'PUT' : 'POST';
    const url = userForm.id ? `${API_BASE}users/${userForm.id}` : `${API_BASE}users`;
    await fetchJson(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    setUserForm({ id: '', name: '', email: '' });
    await loadUsers();
  };

  const handleSubmitProduct = async (event) => {
    event.preventDefault();
    const payload = { name: productForm.name.trim(), description: productForm.description.trim(), price: parseFloat(productForm.price) };
    if (!payload.name || !payload.description || Number.isNaN(payload.price)) return;
    const method = productForm.id ? 'PUT' : 'POST';
    const url = productForm.id ? `${API_BASE}products/${productForm.id}` : `${API_BASE}products`;
    await fetchJson(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    setProductForm({ id: '', name: '', description: '', price: '' });
    await loadProducts();
  };

  const handleSubmitOrder = async (event) => {
    event.preventDefault();
    const payload = { userId: orderForm.userId, productIds: orderForm.productIds, total: parseFloat(orderForm.total), status: orderForm.status };
    if (!payload.userId || payload.productIds.length === 0 || Number.isNaN(payload.total)) return;
    const method = orderForm.id ? 'PUT' : 'POST';
    const url = orderForm.id ? `${API_BASE}orders/${orderForm.id}` : `${API_BASE}orders`;
    const body = JSON.stringify(orderForm.id ? { status: payload.status, productIds: payload.productIds, total: payload.total } : { userId: payload.userId, productIds: payload.productIds, total: payload.total });
    await fetchJson(url, { method, headers: { 'Content-Type': 'application/json' }, body });
    setOrderForm({ id: '', userId: '', productIds: [], total: '', status: 'pending' });
    await loadOrders();
  };

  const handleDeleteUser = async (id) => { await fetchJson(`${API_BASE}users/${id}`, { method: 'DELETE' }); await loadUsers(); };
  const handleDeleteProduct = async (id) => { await fetchJson(`${API_BASE}products/${id}`, { method: 'DELETE' }); await loadProducts(); };
  const handleDeleteOrder = async (id) => { await fetchJson(`${API_BASE}orders/${id}`, { method: 'DELETE' }); await loadOrders(); };

  const handleEditUser = (user) => setUserForm({ id: user.id, name: user.name, email: user.email });
  const handleEditProduct = (product) => setProductForm({ id: product.id, name: product.name, description: product.description, price: product.price });
  const handleEditOrder = (order) => setOrderForm({ id: order.id, userId: order.userId, productIds: order.productIds, total: order.total, status: order.status });

  const pageContent = () => {
    if (loading) return h('div', { className: 'status-banner' }, 'Loading…');
    if (error) return h('div', { className: 'status-banner status-error' }, error);
    switch (view) {
      case 'users':
        return h(UsersPage, { users, onRefresh: loadUsers, onSubmit: handleSubmitUser, onEdit: handleEditUser, onDelete: handleDeleteUser, form: userForm, setForm: setUserForm });
      case 'products':
        return h(ProductsPage, { products, onRefresh: loadProducts, onSubmit: handleSubmitProduct, onEdit: handleEditProduct, onDelete: handleDeleteProduct, form: productForm, setForm: setProductForm });
      case 'orders':
        return h(OrdersPage, { orders, users, products, onRefresh: loadOrders, onSubmit: handleSubmitOrder, onEdit: handleEditOrder, onDelete: handleDeleteOrder, form: orderForm, setForm: setOrderForm });
      default:
        return h(Dashboard, { onNavigate: setView });
    }
  };

  return h('div', { className: 'app-shell' },
    h(PageHeader, { title: view === 'dashboard' ? 'Dashboard' : view.charAt(0).toUpperCase() + view.slice(1), subtitle: 'A clean React interface for managing your store.' }),
    h('nav', { className: 'page-nav' },
      navItems.map((item) =>
        h('button', { key: item.key, className: `nav-link ${view === item.key ? 'active' : ''}`, onClick: () => setView(item.key) }, item.label)
      )
    ),
    pageContent()
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(h(App));
