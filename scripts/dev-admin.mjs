export function createDevAdmin(ctx) {
  const { products, categories, settings, orders, admin, requireAdmin, send, readBody } = ctx;

  const ADMIN_EMAILS = new Set([admin.email.toLowerCase()]);
  const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
  };
  const today = () => new Date().toISOString();
  const dec = (v) => {
    try { return decodeURIComponent(v); } catch { return v; }
  };
  const reply = (res, status, data) => { send(res, status, data); return status; };
  const fail = (res, status, error, code) => reply(res, status, { error, code: code || 'validation_error' });
  const guard = (req, res) => {
    if (requireAdmin(req)) return null;
    if (typeof requireAdmin.isAuthenticated === 'function' && requireAdmin.isAuthenticated(req)) {
      return reply(res, 403, { error: 'Admin access is required for this action.', code: 'forbidden' });
    }
    return reply(res, 401, { error: 'Sign in to continue.', code: 'unauthorized' });
  };
  const intParam = (url, key, fallback, min, max) => {
    const raw = url.searchParams.get(key);
    if (raw === null || raw === '') return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.trunc(n)));
  };
  const pageParams = (url, defLimit = 50, maxLimit = 200) => {
    const limit = intParam(url, 'limit', defLimit, 1, maxLimit);
    const offset = intParam(url, 'offset', 0, 0, 1000000);
    return { limit, offset };
  };
  const qMatch = (q, parts) => {
    if (!q) return true;
    const needle = q.toLowerCase();
    return parts.some((p) => String(p == null ? '' : p).toLowerCase().includes(needle));
  };
  const flagOn = (v) => ['true', '1', 'yes', 'on'].includes(String(v == null ? '' : v).trim().toLowerCase());
  const round2 = (n) => Math.round(Number(n) * 100) / 100;
  const money = (n) => '\u20b9' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const numOrNull = (v, label, min, max) => {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    if (!Number.isFinite(n)) throw new Error(label + ' must be a number.');
    if (min !== undefined && n < min) throw new Error(label + ' must be at least ' + min + '.');
    if (max !== undefined && n > max) throw new Error(label + ' cannot exceed ' + max + '.');
    return n;
  };
  const normalizeList = (v) => {
    if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
    return String(v == null ? '' : v).split(',').map((x) => x.trim()).filter(Boolean);
  };
  const parseDetails = (v) => {
    if (Array.isArray(v)) {
      return v.map((pair) => {
        if (Array.isArray(pair)) return [String(pair[0] || '').trim(), String(pair[1] || '').trim()];
        if (pair && typeof pair === 'object') return [String(pair.label || pair[0] || '').trim(), String(pair.value || pair[1] || '').trim()];
        return null;
      }).filter((pair) => pair && pair[0]);
    }
    return String(v == null ? '' : v).split(/\r?\n/).map((line) => {
      const i = line.indexOf(':');
      if (i <= 0) return null;
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }).filter(Boolean);
  };
  const httpErr = (status, message, code) => { const e = new Error(message); e.status = status; e.code = code || (status === 409 ? 'conflict' : 'validation_error'); return e; };
  const slugify = (s) => String(s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  const seller = settings.store || {};
  const adminProfile = () => ({
    id: admin.id, email: admin.email.toLowerCase(), full_name: admin.name, phone: seller.phone || '',
    role: 'superadmin', is_active: true, created_at: daysAgo(120), updated_at: today()
  });
  const settingsUpdatedAt = { store: daysAgo(30), shipping: daysAgo(30), payment_methods: daysAgo(30) };
  const mergedStore = () => ({
    name: '', phone: '', whatsapp: '', email: '', address: '', hours: '', instagram: '',
    ...(settings.store || {})
  });
  const mergedShipping = () => {
    const src = settings.shipping || {};
    const flat = Number(src.flat ?? 0);
    const freeFrom = Number(src.free_from ?? 0);
    const hours = Number(src.cod_reserve_hours ?? 24);
    return {
      flat: Number.isFinite(flat) && flat > 0 ? round2(flat) : 0,
      free_from: Number.isFinite(freeFrom) && freeFrom > 0 ? round2(freeFrom) : 0,
      cod_reserve_hours: Number.isFinite(hours) ? Math.min(168, Math.max(1, Math.round(hours))) : 24
    };
  };
  const mergedPaymentMethods = () => {
    const src = settings.payment_methods || {};
    const out = {};
    for (const key of ['cod', 'upi', 'card', 'bank_transfer', 'razorpay']) {
      const raw = src[key] && typeof src[key] === 'object' ? src[key] : {};
      out[key] = key === 'bank_transfer'
        ? {
            enabled: Boolean(raw.enabled), account_name: String(raw.account_name ?? 'Kashmir Emporium'),
            account_number: String(raw.account_number ?? ''), ifsc: String(raw.ifsc ?? '').toUpperCase(),
            bank_name: String(raw.bank_name ?? ''), branch: String(raw.branch ?? ''), message: String(raw.message ?? '')
          }
        : { enabled: Boolean(raw.enabled), message: String(raw.message ?? '') };
    }
    return out;
  };

  let invSeq = 0;
  let couponSeq = 0;
  let reviewSeq = 0;
  let returnSeq = 0;
  let repairSeq = 0;
  let contactSeq = 0;
  let userSeq = 0;
  let shipmentSeq = 100;
  const seqId = (prefix, counter) => prefix + '-' + String(counter).padStart(4, '0');
  const shortDate = (iso) => {
    const d = new Date(iso);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return String(d.getFullYear()).slice(-2) + mm + dd;
  };

  const inventory = [];
  const prodForInv = products.filter((p) => p.price != null);
  const variantProducts = prodForInv.filter((p) => Array.isArray(p.variants) && p.variants.length);
  const withVariant = variantProducts[0];
  const secondVariant = variantProducts[1];
  const thirdVariant = variantProducts[2];
  const withoutVariant = prodForInv.find((p) => !Array.isArray(p.variants) || !p.variants.length);
  const addInv = (productId, variant, stock, threshold) => {
    inventory.push({
      product_id: productId, variant: variant || '', stock, low_stock_threshold: threshold, updated_at: daysAgo(2)
    });
  };
  if (withVariant) addInv(withVariant.id, withVariant.variants[0], 2, 4);
  if (secondVariant) addInv(secondVariant.id, secondVariant.variants[0], 11, 5);
  if (thirdVariant) addInv(thirdVariant.id, thirdVariant.variants[0], 0, 3);
  if (withoutVariant) addInv(withoutVariant.id, '', 7, 3);

  function productBrief(productId) {
    const p = products.find((x) => x.id === productId);
    if (!p) return null;
    return {
      id: p.id, name: p.name, short_name: p.shortName || p.name, category: p.category,
      image: p.image || null, variants: Array.isArray(p.variants) ? p.variants : []
    };
  }
  function inventoryProduct(p) {
    if (!p) return null;
    return {
      id: p.id, name: p.name, short_name: p.shortName || p.name, category: p.category,
      image: { src: String((p.image && p.image.src) || ''), alt: String((p.image && p.image.alt) || '') },
      variants: Array.isArray(p.variants) ? p.variants : []
    };
  }
  function invOut(row, withProduct) {
    const stock = Number(row.stock);
    const threshold = Number(row.low_stock_threshold);
    const out = {
      product_id: row.product_id,
      variant: row.variant || '',
      stock,
      low_stock_threshold: threshold,
      low_stock: stock > 0 && stock <= threshold,
      out_of_stock: stock === 0,
      updated_at: row.updated_at
    };
    if (withProduct) out.product = inventoryProduct(products.find((x) => x.id === row.product_id));
    return out;
  }
  function normalizeVariant(product, raw) {
    const v = String(raw == null ? '' : raw).trim();
    const allowed = Array.isArray(product.variants) ? product.variants : [];
    if (allowed.length) {
      if (!v) throw new Error('Choose a variant for this piece.');
      if (!allowed.includes(v)) throw new Error('Variant must be one of: ' + allowed.join(', ') + '.');
      return v;
    }
    if (v) throw new Error('This piece has no variants.');
    return '';
  }
  const stockInt = (v, label, max) => {
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > max) throw new Error(label + ' must be a whole number between 0 and ' + max + '.');
    return n;
  };

  const adminProfileSeed = adminProfile();
  const users = [
    adminProfileSeed,
    { id: 'u-1001', email: 'ananya.iyer@example.com', full_name: 'Ananya Iyer', phone: '+91 98200 11223', role: 'customer', is_active: true, created_at: daysAgo(20), updated_at: daysAgo(20) },
    { id: 'u-1002', email: 'rohan.mehta@example.com', full_name: 'Rohan Mehta', phone: '+91 99870 44556', role: 'customer', is_active: true, created_at: daysAgo(12), updated_at: daysAgo(12) },
    { id: 'u-1003', email: 'stores.assistant@example.com', full_name: 'Store Assistant', phone: '+91 98400 77889', role: 'admin', is_active: true, created_at: daysAgo(35), updated_at: daysAgo(35) },
    { id: 'u-1004', email: 'meera.k@example.com', full_name: 'Meera Krishnan', phone: null, role: 'customer', is_active: false, created_at: daysAgo(48), updated_at: daysAgo(10) }
  ];
  function userOut(row) {
    return {
      id: row.id, email: row.email, full_name: row.full_name || '', phone: row.phone ?? null,
      role: row.role, is_active: row.is_active !== false, created_at: row.created_at, updated_at: row.updated_at
    };
  }

  const coupons = [
    {
      id: 'cpn-0001', code: 'WELCOME10', description: '10% off your first order', discount_type: 'percent',
      discount_value: 10, min_order: 2000, max_discount: 500, starts_at: daysAgo(30), expires_at: null,
      usage_limit: 200, per_user_limit: 1, used_count: 14, is_active: true, created_at: daysAgo(30), updated_at: daysAgo(5)
    },
    {
      id: 'cpn-0002', code: 'FESTIVE500', description: 'Flat \u20b9500 off shawls above \u20b95,000', discount_type: 'fixed',
      discount_value: 500, min_order: 5000, max_discount: null, starts_at: daysAgo(10), expires_at: daysAgo(-20),
      usage_limit: 50, per_user_limit: 1, used_count: 6, is_active: true, created_at: daysAgo(10), updated_at: daysAgo(2)
    },
    {
      id: 'cpn-0003', code: 'WINTER15', description: 'Paused winter promotion', discount_type: 'percent',
      discount_value: 15, min_order: 3000, max_discount: 800, starts_at: daysAgo(90), expires_at: daysAgo(40),
      usage_limit: null, per_user_limit: null, used_count: 43, is_active: false, created_at: daysAgo(90), updated_at: daysAgo(40)
    }
  ];
  couponSeq = 3;

  const reviews = [];
  function seedReview(productId, author, rating, title, body, status, days, adminNote) {
    reviewSeq += 1;
    const p = productBrief(productId);
    reviews.push({
      id: seqId('rev', reviewSeq), product_id: productId, product_info: p,
      user_id: null, author_name: author, rating, title, body, status,
      admin_note: adminNote || '', created_at: daysAgo(days), updated_at: daysAgo(days)
    });
  }
  if (prodForInv[0]) seedReview(prodForInv[0].id, 'Ananya I.', 5, 'Heirloom softness', 'The embroidery is even more detailed in person. It arrived beautifully packed.', 'pending', 1, '');
  if (prodForInv[0]) seedReview(prodForInv[0].id, 'Rohan M.', 4, 'Lovely, slightly lighter than expected', 'Beautiful weave and the colour is true to the photos. Ideal for Chennai evenings.', 'approved', 6, '');
  if (prodForInv[1]) seedReview(prodForInv[1].id, 'Meera K.', 2, 'Delivery took too long', 'The shawl is fine, but the courier delay was frustrating.', 'rejected', 15, 'Duplicate of email complaint; resolved offline.');
  if (prodForInv[2]) seedReview(prodForInv[2].id, 'Vikram S.', 5, 'Wedding gift', 'Our family loved it. The gold border is stunning.', 'pending', 0, '');
  if (prodForInv[1]) seedReview(prodForInv[1].id, 'Lakshmi R.', 3, 'Nice colour', 'Expected a thicker weave for the price.', 'approved', 9, '');

  function makeOrderEntry(spec) {
    const p = prodForInv[spec.productIdx % prodForInv.length];
    const qty = spec.qty || 1;
    const unit = Number(p.price) || 1000;
    const subtotal = unit * qty;
    const shipping = 0;
    const discount = 0;
    const total = subtotal + shipping - discount;
    const placed = daysAgo(spec.daysAgo);
    const id = 'ord-s-' + spec.num;
    const orderNo = 'KE-S-' + (1000 + spec.num);
    const address = {
      door: spec.door || '12A', address: spec.address || 'Anna Nagar West',
      city: 'Chennai', state: 'Tamil Nadu', pincode: '600040', notes: ''
    };
    const order = {
      id, order_no: orderNo, user_id: spec.email === adminProfileSeed.email ? admin.id : (spec.userId || null),
      customer_name: spec.name, email: spec.email, phone: spec.phone, address,
      subtotal, discount, shipping, total, currency: 'INR', coupon_code: null,
      payment_method: spec.payment_method, payment_status: spec.payment_status, status: spec.status,
      notes: spec.notes || '', admin_notes: spec.admin_notes || '', placed_at: placed, delivered_at: spec.delivered_at || null,
      cancelled_at: spec.cancelled_at || null, updated_at: spec.updated_at || placed, stock_reserved_until: null, shipment: spec.shipment || null
    };
    const items = [{
      id: 'oi-s-' + spec.num + '-0', order_id: id, product_id: p.id, name: p.name, variant: (spec.variant != null ? spec.variant : ((p.variants && p.variants[0]) || '')),
      qty, unit_price: unit, line_total: subtotal, image: p.image || null, created_at: placed
    }];
    const payment = {
      id: 'pay-s-' + spec.num, order_id: id, provider: spec.provider, amount: total, status: spec.pay_status,
      upi_id: spec.upi_id || null, utr: spec.utr || null, bank_reference: spec.bank_reference || null,
      proof_url: spec.proof_url || null, notes: spec.pay_notes || '', verified_at: spec.verified_at || null,
      verified_by: spec.verified_by || null, refund_amount: null, refund_reference: null,
      created_at: placed, updated_at: spec.pay_updated_at || placed
    };
    orders.push({ id, order, items, payment });
    return { id, order, items, payment };
  }

  const shippedAt = daysAgo(1);
  const sampleShipment1 = {
    id: 'shp-101', order_id: 'ord-s-2', carrier: 'Delhivery', tracking_number: 'DL482910337IN',
    tracking_url: 'https://www.delhivery.com/track/package/DL482910337IN', status: 'in_transit',
    shipped_at: shippedAt, delivered_at: null, notes: 'Picked up from Spencer Plaza.', created_at: shippedAt, updated_at: shippedAt
  };
  const deliveredAt = daysAgo(1);
  const sampleShipment2 = {
    id: 'shp-102', order_id: 'ord-s-3', carrier: 'India Post', tracking_number: 'EM901284771IN',
    tracking_url: 'https://www.indiapost.gov.in/track/EM901284771IN', status: 'delivered',
    shipped_at: daysAgo(3), delivered_at: deliveredAt, notes: 'Signed by customer.', created_at: daysAgo(3), updated_at: deliveredAt
  };
  const sample1 = prodForInv[0] ? makeOrderEntry({
    num: 1, productIdx: 0, name: 'Ananya Iyer', email: 'ananya.iyer@example.com', phone: '+91 98200 11223',
    userId: 'u-1001', daysAgo: 0, qty: 1, payment_method: 'upi', provider: 'razorpay', payment_status: 'paid', status: 'confirmed',
    pay_status: 'captured', utr: '402918837261', verified_at: daysAgo(0), verified_by: admin.id,
    upi_id: 'ananya@okhdfcbank', notes: 'Gift wrap requested.'
  }) : null;
  const sample2 = prodForInv[1] ? makeOrderEntry({
    num: 2, productIdx: 1, name: 'Rohan Mehta', email: 'rohan.mehta@example.com', phone: '+91 99870 44556',
    userId: 'u-1002', daysAgo: 2, qty: 1, payment_method: 'card', provider: 'razorpay', payment_status: 'paid', status: 'shipped',
    pay_status: 'captured', verified_at: daysAgo(2), verified_by: admin.id, shipment: sampleShipment1,
    pay_notes: 'Visa ending 4421', notes: 'Deliver before 6pm.'
  }) : null;
  const sample3 = prodForInv[2] ? makeOrderEntry({
    num: 3, productIdx: 2, name: 'Meera Krishnan', email: 'meera.k@example.com', phone: '+91 98840 55667',
    userId: 'u-1004', daysAgo: 5, qty: 1, payment_method: 'cod', provider: 'cod', payment_status: 'paid', status: 'delivered',
    pay_status: 'captured', verified_at: deliveredAt, verified_by: admin.id, delivered_at: deliveredAt, shipment: sampleShipment2,
    variant: '', notes: ''
  }) : null;
  const sample4 = prodForInv[3] ? makeOrderEntry({
    num: 4, productIdx: 3, name: 'Karthik Raman', email: 'karthik.raman@example.com', phone: '+91 90030 12211',
    daysAgo: 4, qty: 1, payment_method: 'cod', provider: 'cod', payment_status: 'cancelled', status: 'cancelled',
    pay_status: 'cancelled', cancelled_at: daysAgo(3), updated_at: daysAgo(3), notes: 'Customer changed mind.'
  }) : null;
  const sample5 = prodForInv[4] ? makeOrderEntry({
    num: 5, productIdx: 4, name: 'Divya Narayanan', email: 'divya.n@example.com', phone: '+91 94440 88990',
    daysAgo: 1, qty: 1, payment_method: 'bank_transfer', provider: 'bank_transfer', payment_status: 'pending_verification', status: 'placed',
    pay_status: 'pending_verification', utr: 'AXIS998812345', bank_reference: 'NEFT-AXIS-77120',
    proof_url: prodForInv[4] && prodForInv[4].image && prodForInv[4].image.src ? prodForInv[4].image.src : null, pay_notes: 'Transferred from Axis Bank.'
  }) : null;
  const sample6 = prodForInv[5] ? makeOrderEntry({
    num: 6, productIdx: 5, name: 'Suresh Pillai', email: 'suresh.pillai@example.com', phone: '+91 98860 33445',
    daysAgo: 8, qty: 2, payment_method: 'razorpay', provider: 'razorpay', payment_status: 'paid', status: 'returned',
    pay_status: 'captured', verified_at: daysAgo(8), verified_by: admin.id, variant: ''
  }) : null;
  shipmentSeq = 102;

  const returns = [];
  function seedReturn(orderEntry, spec) {
    returnSeq += 1;
    const createdAt = daysAgo(spec.daysAgo);
    returns.push({
      id: seqId('ret', returnSeq), return_no: 'RET-' + shortDate(createdAt) + '-' + String(returnSeq).padStart(3, '0'),
      order_id: orderEntry.id, order_item_id: orderEntry.items[0].id, user_id: orderEntry.order.user_id || null,
      email: orderEntry.order.email, reason: spec.reason, details: spec.details, status: spec.status,
      admin_note: spec.admin_note || '', refund_amount: spec.refund_amount ?? null, refund_reference: spec.refund_reference || null,
      created_at: createdAt, resolved_at: spec.resolved_at || null, updated_at: spec.resolved_at || createdAt
    });
  }
  if (sample3) seedReturn(sample3, { daysAgo: 2, reason: 'damaged', details: 'The fringe on one corner arrived frayed. Photos shared over email.', status: 'requested' });
  if (sample2) seedReturn(sample2, { daysAgo: 1, reason: 'wrong_item', details: 'Received a different colourway than ordered.', status: 'approved', admin_note: 'Pickup scheduled with Delhivery.', resolved_at: null });
  if (sample6) seedReturn(sample6, { daysAgo: 7, reason: 'not_as_described', details: 'Weave felt heavier than described.', status: 'refunded', admin_note: 'Refund completed to source.', refund_amount: sample6.order.total, refund_reference: 'RZP-RFND-88271', resolved_at: daysAgo(5) });

  const repairs = [];
  function seedRepair(spec) {
    repairSeq += 1;
    const createdAt = daysAgo(spec.daysAgo);
    const orderEntry = spec.orderEntry || null;
    repairs.push({
      id: seqId('rep', repairSeq), repair_no: 'REP-' + shortDate(createdAt) + '-' + String(repairSeq).padStart(3, '0'),
      user_id: spec.user_id || null, name: spec.name, email: spec.email, phone: spec.phone,
      order_no: orderEntry ? orderEntry.order.order_no : (spec.order_no || null), product_id: spec.product_id || null,
      craft: spec.craft || 'other', item: spec.item, issue: spec.issue, details: spec.details,
      photo_urls: spec.photo_urls || [], status: spec.status, admin_note: spec.admin_note || '',
      quote_amount: spec.quote_amount ?? null, created_at: createdAt, updated_at: spec.updated_at || createdAt,
      resolved_at: spec.resolved_at || null
    });
  }
  seedRepair({
    daysAgo: 2, name: 'Ananya Iyer', email: 'ananya.iyer@example.com', phone: '+91 98200 11223', user_id: 'u-1001',
    product_id: prodForInv[0] ? prodForInv[0].id : null, craft: 'pashmina', item: 'Embroidered Pashmina Shawl', issue: 'loose_thread',
    details: 'A gold zari thread near the border has loosened after the first wear.', status: 'requested',
    photo_urls: prodForInv[0] && prodForInv[0].image && prodForInv[0].image.src ? [prodForInv[0].image.src] : []
  });
  seedRepair({
    daysAgo: 9, name: 'Rohan Mehta', email: 'rohan.mehta@example.com', phone: '+91 99870 44556', orderEntry: sample2,
    product_id: prodForInv[1] ? prodForInv[1].id : null, craft: 'pashmina', item: 'Kani Weave Wrap', issue: 'colour_bleed',
    details: 'A small pink tint appeared on the cream border after dry cleaning.', status: 'quoted',
    quote_amount: 650, admin_note: 'Colour restoration quote shared over email.', photo_urls: []
  });
  seedRepair({
    daysAgo: 30, name: 'Suresh Pillai', email: 'suresh.pillai@example.com', phone: '+91 98860 33445', orderEntry: sample6,
    product_id: prodForInv[5] ? prodForInv[5].id : null, craft: 'pashmina', item: 'Sozni Border Shawl', issue: 'tassels',
    details: 'Requested fresh tassels in matching ivory thread.', status: 'completed',
    admin_note: 'Completed and couriered back.', resolved_at: daysAgo(24), updated_at: daysAgo(24), photo_urls: []
  });

  const messages = [];
  function seedMessage(spec) {
    contactSeq += 1;
    const createdAt = daysAgo(spec.daysAgo);
    messages.push({
      id: seqId('msg', contactSeq), name: spec.name, email: spec.email || null, phone: spec.phone || null,
      subject: spec.subject || '', message: spec.message, status: spec.status || 'new',
      admin_note: spec.admin_note || '', created_at: createdAt, updated_at: spec.updated_at || createdAt
    });
  }
  seedMessage({ daysAgo: 0, name: 'Divya Narayanan', email: 'divya.n@example.com', phone: '+91 94440 88990', subject: 'Bank transfer receipt', message: 'I have transferred the amount for order KE-S-1005. Sharing the UTR over WhatsApp as well.', status: 'new' });
  seedMessage({ daysAgo: 1, name: 'Karthik Raman', email: 'karthik.raman@example.com', phone: '+91 90030 12211', subject: 'Bulk gifting enquiry', message: 'Looking for 12 pashmina shawls with individual gift boxes for a wedding in February. Do you offer corporate gifting rates?', status: 'new' });
  seedMessage({ daysAgo: 4, name: 'Lakshmi R.', email: 'lakshmi.r@example.com', subject: 'Care instructions', message: 'Could you confirm whether the Jamawar shawl can be dry cleaned locally in Bengaluru?', status: 'replied', admin_note: 'Replied with care card and recommended cleaner.', updated_at: daysAgo(3) });

  const paymentMethodsByProvider = new Set(['razorpay', 'bank_transfer', 'cod', 'manual', 'upi', 'card']);
  function fullPayment(p) {
    if (!p) return null;
    return {
      id: p.id, order_id: p.order_id, provider: p.provider || 'razorpay', amount: Number(p.amount) || 0,
      status: p.status || 'pending', razorpay_order_id: p.razorpay_order_id || null,
      razorpay_payment_id: p.razorpay_payment_id || null, upi_id: p.upi_id || null, utr: p.utr || null,
      bank_reference: p.bank_reference || null, proof_url: p.proof_url || null, notes: p.notes || '',
      verified_at: p.verified_at || null, verified_by: p.verified_by || null, refund_amount: p.refund_amount ?? null,
      refund_reference: p.refund_reference || null, created_at: p.created_at, updated_at: p.updated_at || p.created_at
    };
  }
  function orderBrief(order) {
    if (!order) return null;
    return { id: order.id, order_no: order.order_no, customer_name: order.customer_name, email: order.email, status: order.status, payment_status: order.payment_status, total: order.total };
  }
  function findOrder(idOrNo) {
    const key = dec(idOrNo);
    return orders.find((e) => e.id === key || e.order.order_no === key) || null;
  }
  function findShipment(id) {
    const key = dec(id);
    for (const entry of orders) {
      if (entry.shipment && entry.shipment.id === key) return { entry, shipment: entry.shipment };
      if (!entry.shipment && entry.order.shipment && entry.order.shipment.id === key) {
        entry.shipment = entry.order.shipment;
        return { entry, shipment: entry.shipment };
      }
    }
    return null;
  }
  function syncShipment(entry, shipment) {
    entry.shipment = shipment;
    entry.order.shipment = shipment;
  }
  function returnWithOrder(ret) {
    const entry = orders.find((e) => e.id === ret.order_id) || null;
    return Object.assign({}, ret, { order_info: orderBrief(entry && entry.order) });
  }

  const ORDER_STATUSES = ['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'returned'];
  const ORDER_TRANSITIONS = {
    placed: ['confirmed', 'packed', 'shipped', 'cancelled'],
    confirmed: ['packed', 'shipped', 'cancelled'],
    packed: ['shipped', 'cancelled'],
    shipped: ['delivered', 'returned'],
    delivered: ['returned'],
    cancelled: [],
    returned: []
  };
  const SHIPMENT_STATUSES = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'rto', 'lost'];
  const CREATE_SHIPMENT_STATUSES = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery'];
  const SHIPMENT_CHAIN = ['pending', 'ready', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered'];
  const TERMINAL_SHIPMENT_STATUSES = ['delivered', 'rto', 'lost'];
  const PAYMENT_STATUSES = ['pending', 'created', 'authorized', 'pending_verification', 'verified', 'captured', 'failed', 'cancelled', 'refunded', 'partially_refunded'];
  const CONTACT_STATUSES = ['new', 'read', 'replied', 'spam', 'closed'];
  const REVIEW_STATUSES = ['pending', 'approved', 'rejected'];
  const RETURN_TRANSITIONS = {
    requested: ['approved', 'rejected', 'cancelled'], approved: ['received', 'rejected', 'cancelled'],
    received: ['refunded'], rejected: [], refunded: [], cancelled: []
  };
  const REPAIR_TRANSITIONS = {
    requested: ['reviewing', 'declined', 'cancelled'], reviewing: ['quoted', 'declined', 'cancelled'],
    quoted: ['approved', 'declined', 'cancelled'], approved: ['in_progress', 'cancelled'],
    in_progress: ['completed', 'cancelled'], completed: [], declined: [], cancelled: []
  };
  const REPAIR_RESOLVED = new Set(['completed', 'declined', 'cancelled']);
  const REPAIR_CRAFTS = ['pashmina', 'carpet', 'papier-mache', 'walnut', 'other'];

  function appendNote(existing, line) {
    const clean = String(existing ?? '');
    return clean.trim() ? clean + '\n' + line : line;
  }
  function setOrderStatus(entry, rawNext, rawNote) {
    const order = entry.order;
    const next = String(rawNext ?? '').trim().toLowerCase();
    if (!ORDER_STATUSES.includes(next)) throw httpErr(400, 'Invalid order status.', 'invalid_status');
    const note = String(rawNote ?? '').trim();
    const prev = order.status;
    if (next === prev) {
      if (note) order.notes = note;
      return { changed: false, previous_status: null, order };
    }
    if (prev === 'cancelled') throw httpErr(409, 'Order is already cancelled and cannot be changed.', 'invalid_transition');
    if (next === 'cancelled' && ['shipped', 'delivered', 'returned'].includes(prev)) {
      throw httpErr(409, 'Shipped, delivered or returned orders cannot be cancelled; use a return instead.', 'invalid_transition');
    }
    if (next === 'returned' && !['shipped', 'delivered'].includes(prev)) {
      throw httpErr(409, 'Only shipped or delivered orders can be marked returned.', 'invalid_transition');
    }
    if (!(ORDER_TRANSITIONS[prev] || []).includes(next)) {
      const allowed = ORDER_TRANSITIONS[prev] || [];
      const hint = allowed.length ? ' Allowed next: ' + allowed.join(', ') + '.' : '';
      throw httpErr(409, `Cannot move an order from "${prev}" to "${next}".` + hint, 'invalid_transition');
    }
    const now = today();
    order.status = next;
    if (next === 'cancelled') {
      order.cancelled_at = now;
      for (const item of entry.items) {
        const row = inventory.find((r) => r.product_id === item.product_id && (r.variant || '') === (item.variant || ''));
        if (row) row.stock = Number(row.stock) + Number(item.qty || 0);
      }
      if (entry.payment && ['pending', 'created', 'authorized', 'pending_verification'].includes(entry.payment.status)) {
        entry.payment.status = 'cancelled';
        entry.payment.updated_at = now;
      }
      if (order.coupon_code) {
        const c = coupons.find((x) => x.code === order.coupon_code);
        if (c) c.used_count = Math.max(0, Number(c.used_count || 0) - 1);
      }
      if (['pending', 'pending_verification', 'failed'].includes(order.payment_status)) order.payment_status = 'cancelled';
    }
    if (next === 'delivered') {
      order.delivered_at = order.delivered_at || now;
      if (order.payment_method === 'cod' && ['pending', 'failed'].includes(order.payment_status)) order.payment_status = 'paid';
      if (order.payment_method === 'cod' && order.payment_status === 'paid') {
        const pay = entry.payment;
        if (pay && ['pending', 'failed'].includes(pay.status)) {
          pay.status = 'captured';
          pay.verified_at = pay.verified_at || now;
          pay.notes = appendNote(pay.notes, 'Cash collected on delivery.');
          pay.updated_at = now;
        }
      }
    }
    if (['confirmed', 'packed', 'shipped', 'delivered', 'cancelled', 'returned'].includes(next)) {
      order.stock_reserved_until = null;
    }
    if (note) order.notes = note;
    order.updated_at = now;
    return { changed: true, previous_status: prev, order };
  }

  function normalizeProduct(body, existing) {
    const base = existing || {};
    const pick = (key, alt) => (body[key] !== undefined ? body[key] : (alt !== undefined && base[alt] !== undefined ? base[alt] : base[key]));
    const name = String(pick('name') ?? '').trim();
    if (!name) throw new Error('Product name is required.');
    if (name.length > 200) throw new Error('Product name is too long.');
    const category = String(pick('category') ?? '').trim();
    if (!categories.some((c) => c.slug === category)) throw new Error('Choose a valid category.');
    const imageRaw = body.image !== undefined ? body.image : base.image;
    const image = { src: String(imageRaw && imageRaw.src || '').trim(), alt: String(imageRaw && imageRaw.alt || name).trim() || name };
    if (!image.src) throw new Error('Main image URL is required.');
    const rawGallery = body.gallery !== undefined ? body.gallery : (base.gallery || []);
    const gallery = (Array.isArray(rawGallery) ? rawGallery : []).map((g) => {
      if (typeof g === 'string') return { src: g.trim(), alt: name };
      return { src: String(g && g.src || '').trim(), alt: String(g && g.alt || '').trim() || name };
    }).filter((g) => g.src && g.src !== image.src);
    const priceRaw = pick('price');
    let price = null;
    if (priceRaw !== null && priceRaw !== undefined && priceRaw !== '') {
      price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0) throw new Error('Price must be zero or a positive amount.');
    }
    const detailsRaw = body.details !== undefined ? body.details : (base.details || []);
    const variantsRaw = body.variants !== undefined ? body.variants : (base.variants || []);
    const id = existing ? existing.id : (body.id ? String(body.id).trim() : slugify(name));
    if (existing && body.id && String(body.id).trim() !== existing.id) throw new Error('Product id cannot be changed.');
    if (!existing) {
      if (!/^[a-z0-9][a-z0-9-]{1,79}$/.test(id)) throw new Error('Product id must use lowercase letters, numbers and hyphens.');
      if (products.some((p) => p.id === id)) throw httpErr(409, 'A product with this id already exists.');
    }
    return {
      id, name, shortName: String(pick('shortName', 'short_name') ?? name).trim() || name,
      category, craft: String(pick('craft') ?? '').trim(), price, image, gallery,
      meta: String(pick('meta') ?? '').trim(), badge: String(pick('badge') ?? '').trim(),
      description: String(pick('description') ?? '').trim(), details: parseDetails(detailsRaw),
      variants: normalizeList(variantsRaw), lead: String(pick('lead') ?? '').trim(),
      featured: Boolean(pick('featured', 'is_featured'))
    };
  }

  function couponDto(body, existing) {
    const base = existing || {};
    const has = (k) => body[k] !== undefined;
    const val = (k) => (has(k) ? body[k] : base[k]);
    const rawCode = String(has('code') || !existing ? (body.code ?? '') : base.code).trim().toUpperCase();
    if (existing && has('code') && rawCode !== existing.code) {
      throw httpErr(400, 'Coupon code cannot be changed. Create a new coupon instead.', 'code_immutable');
    }
    const code = existing ? existing.code : rawCode;
    if (!existing && !/^[A-Z0-9][A-Z0-9_-]{1,39}$/.test(code)) throw new Error('Coupon code must be 2\u201340 characters: letters, numbers, dashes or underscores.');
    if (!existing && coupons.some((c) => c.code === code)) throw httpErr(409, `Coupon "${code}" already exists.`, 'duplicate');
    const description = String(val('description') ?? '').trim();
    if (description.length > 300) throw new Error('Description cannot exceed 300 characters.');
    const type = String(val('discount_type') || '').toLowerCase();
    if (!['percent', 'fixed'].includes(type)) throw new Error('discount_type must be "percent" or "fixed".');
    const discountValue = Number(val('discount_value'));
    if (!Number.isFinite(discountValue) || discountValue < 0.01) throw new Error('discount_value must be at least 0.01.');
    if (type === 'percent' && discountValue > 100) throw new Error('A percentage discount cannot exceed 100.');
    const minOrder = val('min_order') === null || val('min_order') === '' ? 0 : Number(val('min_order') ?? 0);
    if (!Number.isFinite(minOrder) || minOrder < 0) throw new Error('min_order must be zero or more.');
    const maxRaw = val('max_discount');
    const maxDiscount = maxRaw === null || maxRaw === undefined || maxRaw === '' ? null : Number(maxRaw);
    if (maxDiscount !== null && (!Number.isFinite(maxDiscount) || maxDiscount < 0.01)) throw new Error('max_discount must be at least 0.01.');
    const startsRaw = val('starts_at');
    const expiresRaw = val('expires_at');
    const startsAt = startsRaw ? new Date(startsRaw) : null;
    const expiresAt = expiresRaw ? new Date(expiresRaw) : null;
    if (startsAt && Number.isNaN(startsAt.getTime())) throw new Error('starts_at is not a valid date.');
    if (expiresAt && Number.isNaN(expiresAt.getTime())) throw new Error('expires_at is not a valid date.');
    if (startsAt && expiresAt && expiresAt <= startsAt) throw new Error('expires_at must be after starts_at.');
    const limitRaw = val('usage_limit');
    const perUserRaw = val('per_user_limit');
    const usageLimit = limitRaw === null || limitRaw === undefined || limitRaw === '' ? null : Number(limitRaw);
    const perUserLimit = perUserRaw === null || perUserRaw === undefined || perUserRaw === '' ? null : Number(perUserRaw);
    if (usageLimit !== null && (!Number.isInteger(usageLimit) || usageLimit < 1)) throw new Error('usage_limit must be a whole number of 1 or more.');
    if (perUserLimit !== null && (!Number.isInteger(perUserLimit) || perUserLimit < 1)) throw new Error('per_user_limit must be a whole number of 1 or more.');
    if (existing && usageLimit !== null && usageLimit < Number(existing.used_count || 0)) {
      throw new Error(`usage_limit cannot be lower than the ${existing.used_count} times already used.`);
    }
    const activeRaw = val('is_active');
    const isActive = typeof activeRaw === 'string'
      ? !['false', '0', 'no', 'off', ''].includes(activeRaw.trim().toLowerCase())
      : (activeRaw === undefined || activeRaw === null ? true : Boolean(activeRaw));
    const now = today();
    return {
      id: existing ? existing.id : seqId('cpn', ++couponSeq), code, description,
      discount_type: type, discount_value: discountValue, min_order: minOrder, max_discount: maxDiscount,
      starts_at: startsAt ? startsAt.toISOString() : null, expires_at: expiresAt ? expiresAt.toISOString() : null,
      usage_limit: usageLimit, per_user_limit: perUserLimit, used_count: existing ? existing.used_count : 0,
      is_active: isActive, created_at: existing ? existing.created_at : now, updated_at: now
    };
  }

  function parseDateRange(url, opts = {}) {
    const fromRaw = url.searchParams.get('from');
    const toRaw = url.searchParams.get('to');
    let from;
    let to;
    if (fromRaw) {
      from = new Date(fromRaw + (/T/.test(fromRaw) ? '' : 'T00:00:00'));
      if (Number.isNaN(from.getTime())) throw new Error('from must be a valid date.');
    } else if (opts.monthStart) {
      from = new Date();
      from.setDate(1);
      from.setHours(0, 0, 0, 0);
    } else {
      from = new Date();
      from.setDate(from.getDate() - 30);
      from.setHours(0, 0, 0, 0);
    }
    if (toRaw) {
      to = new Date(toRaw + (/T/.test(toRaw) ? '' : 'T23:59:59.999'));
      if (Number.isNaN(to.getTime())) throw new Error('to must be a valid date.');
    } else {
      to = new Date();
      to.setHours(23, 59, 59, 999);
    }
    if (from > to) throw new Error('from must be before to.');
    return { from, to };
  }
  function ordersInRange(range) {
    return orders.filter((e) => {
      const t = new Date(e.order.placed_at).getTime();
      return t >= range.from.getTime() && t <= range.to.getTime();
    });
  }

  const handleAdmin = async function handleAdmin(req, res, method, pathname, url) {
    const p = pathname;
    let m;

    if (method === 'GET' && p === '/health') return null;

    if (method === 'POST' && p === '/auth/logout') {
      return reply(res, 200, { ok: true });
    }

    if (p === '/products' && method === 'POST') {
      const g = guard(req, res); if (g) return g;
      const body = await readBody(req);
      let next;
      try { next = normalizeProduct(body, null); } catch (e) { return fail(res, e.status || 400, e.message, e.code); }
      products.push(next);
      return reply(res, 201, next);
    }
    if ((m = p.match(/^\/products\/([^/]+)$/))) {
      const id = dec(m[1]);
      if (method === 'GET') {
        const product = products.find((x) => x.id === id);
        if (!product) return fail(res, 404, 'Product not found.', 'not_found');
        return reply(res, 200, product);
      }
      if (method === 'PATCH' || method === 'PUT') {
        const g = guard(req, res); if (g) return g;
        const idx = products.findIndex((x) => x.id === id);
        if (idx === -1) return fail(res, 404, 'Product not found.', 'not_found');
        const body = await readBody(req);
        let next;
        try { next = normalizeProduct(body, products[idx]); } catch (e) { return fail(res, e.status || 400, e.message, e.code); }
        products[idx] = next;
        return reply(res, 200, next);
      }
      if (method === 'DELETE') {
        const g = guard(req, res); if (g) return g;
        const idx = products.findIndex((x) => x.id === id);
        if (idx === -1) return fail(res, 404, 'Product not found.', 'not_found');
        products.splice(idx, 1);
        for (let i = inventory.length - 1; i >= 0; i--) if (inventory[i].product_id === id) inventory.splice(i, 1);
        return reply(res, 200, { ok: true, deleted: id });
      }
    }
    if (method === 'GET' && p === '/admin/categories') {
      const g = guard(req, res); if (g) return g;
      return reply(res, 200, categories.map((c) => ({ slug: c.slug, label: c.label, title: c.title || '', lede: c.lede || '', filters: c.filters || [], sort_order: c.sort_order ?? 0, is_active: c.is_active !== false })));
    }

    if (method === 'GET' && p === '/admin/system') {
      const g = guard(req, res); if (g) return g;
      const rzp = Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
      return reply(res, 200, {
        time: today(),
        integrations: {
          supabase: { configured: true, url: 'local-dev' },
          razorpay: { configured: rzp, mode: rzp ? (String(process.env.RAZORPAY_KEY_ID).startsWith('rzp_live_') ? 'live' : 'test') : 'disabled', webhook_secret_configured: rzp },
          email: { configured: Boolean(process.env.RESEND_API_KEY), provider: 'resend', from: process.env.EMAIL_FROM || null },
          turnstile: { configured: Boolean(process.env.TURNSTILE_SECRET_KEY) },
          reviews_auto_approve: false
        },
        webhooks: { razorpay: '/payments/webhook/razorpay' },
        http: { site_url: 'http://127.0.0.1:4173/theexstudio001-yra.github.io/' },
        cron: { secret_configured: false, pg_cron_installed: false }
      });
    }

    if (method === 'GET' && p === '/admin/settings') {
      const g = guard(req, res); if (g) return g;
      return reply(res, 200, {
        store: mergedStore(),
        shipping: mergedShipping(),
        payment_methods: mergedPaymentMethods(),
        updated_at: { ...settingsUpdatedAt }
      });
    }

    if ((m = p.match(/^\/settings\/(store|shipping|payment_methods)$/))) {
      if (method !== 'PUT' && method !== 'PATCH') return null;
      const g = guard(req, res); if (g) return g;
      const key = m[1];
      const body = await readBody(req);
      const now = today();
      const has = (k) => body[k] !== undefined;
      const cleanStr = (v) => String(v ?? '').trim();
      if (key === 'store') {
        const next = mergedStore();
        for (const field of ['name', 'phone', 'whatsapp', 'email', 'address', 'hours', 'instagram']) {
          if (!has(field)) continue;
          const max = field === 'address' ? 500 : 300;
          const value = cleanStr(body[field]);
          if (value.length > max) return fail(res, 400, `store.${field} cannot exceed ${max} characters.`);
          next[field] = value;
        }
        if (!next.name) return fail(res, 400, 'store.name is required.');
        if (next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) return fail(res, 400, 'store.email must be a valid email address.');
        if (next.instagram && !/^https?:\/\/\S+$/i.test(next.instagram)) return fail(res, 400, 'store.instagram must be a valid http(s) link.');
        settings.store = next;
        settingsUpdatedAt.store = now;
        return reply(res, 200, { key, value: mergedStore(), updated_at: now });
      }
      if (key === 'shipping') {
        const current = mergedShipping();
        let flat = current.flat;
        let freeFrom = current.free_from;
        let codHours = current.cod_reserve_hours;
        try {
          if (has('flat')) flat = numOrNull(body.flat, 'shipping.flat', 0, 1000000) ?? 0;
          if (has('free_from')) freeFrom = numOrNull(body.free_from, 'shipping.free_from', 0, 10000000) ?? 0;
          if (has('cod_reserve_hours')) {
            const parsed = numOrNull(body.cod_reserve_hours, 'shipping.cod_reserve_hours', 1, 168);
            codHours = parsed === null ? codHours : Math.round(parsed);
          }
        } catch (e) { return fail(res, 400, e.message); }
        settings.shipping = { flat: round2(flat), free_from: round2(freeFrom), cod_reserve_hours: codHours };
        settingsUpdatedAt.shipping = now;
        return reply(res, 200, { key, value: mergedShipping(), updated_at: now });
      }
      const next = mergedPaymentMethods();
      const section = (k) => (body[k] && typeof body[k] === 'object' && !Array.isArray(body[k]) ? body[k] : null);
      const boolOf = (v, fallback) => {
        if (v === undefined) return fallback;
        if (typeof v === 'string') return !['false', '0', 'no', 'off', ''].includes(v.trim().toLowerCase());
        return Boolean(v);
      };
      for (const method of ['cod', 'upi', 'card', 'razorpay']) {
        const src = section(method);
        if (!src) continue;
        if (src.enabled !== undefined) next[method].enabled = boolOf(src.enabled, next[method].enabled);
        if (src.message !== undefined) {
          const msg = cleanStr(src.message);
          if (msg.length > 300) return fail(res, 400, `${method}.message cannot exceed 300 characters.`);
          next[method].message = msg;
        }
      }
      const bankIn = section('bank_transfer');
      if (bankIn) {
        if (bankIn.enabled !== undefined) next.bank_transfer.enabled = boolOf(bankIn.enabled, next.bank_transfer.enabled);
        if (bankIn.account_name !== undefined) next.bank_transfer.account_name = cleanStr(bankIn.account_name).slice(0, 120) || 'Kashmir Emporium';
        if (bankIn.account_number !== undefined) next.bank_transfer.account_number = cleanStr(bankIn.account_number).replace(/\D/g, '');
        if (bankIn.ifsc !== undefined) next.bank_transfer.ifsc = cleanStr(bankIn.ifsc).toUpperCase().slice(0, 20);
        if (bankIn.bank_name !== undefined) next.bank_transfer.bank_name = cleanStr(bankIn.bank_name).slice(0, 120);
        if (bankIn.branch !== undefined) next.bank_transfer.branch = cleanStr(bankIn.branch).slice(0, 120);
        if (bankIn.message !== undefined) next.bank_transfer.message = cleanStr(bankIn.message).slice(0, 300);
      }
      const bank = next.bank_transfer;
      if (bank.enabled) {
        if (!bank.account_name || !bank.account_number || !bank.ifsc || !bank.bank_name) {
          return fail(res, 400, 'Fill in account name, account number, IFSC and bank name before enabling bank transfer.');
        }
        if (bank.account_number.length < 6) return fail(res, 400, 'Account number must be at least 6 digits.');
        if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(bank.ifsc)) return fail(res, 400, 'IFSC must look like SBIN0001234 (4 letters, 0, 6 alphanumeric).');
      }
      settings.payment_methods = next;
      settingsUpdatedAt.payment_methods = now;
      return reply(res, 200, { key, value: mergedPaymentMethods(), updated_at: now });
    }

    if (method === 'GET' && p === '/reports/overview') {
      const g = guard(req, res); if (g) return g;
      let range; try { range = parseDateRange(url, { monthStart: true }); } catch (e) { return fail(res, 400, e.message); }
      const inRange = ordersInRange(range);
      const byStatus = {};
      let gross = 0; let collected = 0; let pending = 0; let paid = 0; let cancelled = 0;
      for (const e of inRange) {
        const o = e.order;
        byStatus[o.status] = (byStatus[o.status] || 0) + 1;
        if (o.status === 'cancelled') { cancelled += 1; continue; }
        const total = Number(o.total) || 0;
        gross += total;
        if (o.payment_status === 'paid') { collected += total; paid += 1; }
        else if (['pending', 'pending_verification'].includes(o.payment_status)) pending += total;
      }
      const paidActive = inRange.filter((e) => e.order.status !== 'cancelled' && e.order.payment_status === 'paid');
      const aov = paidActive.length ? round2(paidActive.reduce((s, e) => s + (Number(e.order.total) || 0), 0) / paidActive.length) : 0;
      return reply(res, 200, {
        range: { from: range.from.toISOString(), to: range.to.toISOString() },
        orders: { total: inRange.length, paid, cancelled, by_status: byStatus },
        revenue: { gross: round2(gross), collected: round2(collected), pending: round2(pending) },
        aov,
        customers: {
          total: users.filter((u) => u.role === 'customer').length,
          new: users.filter((u) => u.role === 'customer' && new Date(u.created_at) >= range.from && new Date(u.created_at) <= range.to).length
        },
        moderation: {
          pending_reviews: reviews.filter((r) => r.status === 'pending').length,
          open_returns: returns.filter((r) => ['requested', 'approved', 'received'].includes(r.status)).length,
          new_messages: messages.filter((x) => x.status === 'new').length
        },
        inventory: {
          tracked_skus: inventory.length,
          out_of_stock: inventory.filter((r) => Number(r.stock) === 0).length,
          low_stock: inventory.filter((r) => Number(r.stock) > 0 && Number(r.stock) <= Number(r.low_stock_threshold)).length
        }
      });
    }

    if (method === 'GET' && p === '/reports/sales') {
      const g = guard(req, res); if (g) return g;
      const group = String(url.searchParams.get('group') || 'day').toLowerCase();
      if (!['day', 'week', 'month'].includes(group)) return fail(res, 400, 'group must be day, week or month.');
      let range; try { range = parseDateRange(url); } catch (e) { return fail(res, 400, e.message); }
      const buckets = new Map();
      for (const e of ordersInRange(range)) {
        const o = e.order;
        if (o.status === 'cancelled') continue;
        const d = new Date(o.placed_at);
        let bucket;
        if (group === 'month') {
          bucket = d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-01';
        } else if (group === 'week') {
          const wd = (d.getUTCDay() + 6) % 7;
          bucket = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - wd)).toISOString().slice(0, 10);
        } else {
          bucket = d.toISOString().slice(0, 10);
        }
        const row = buckets.get(bucket) || { bucket, orders: 0, gross: 0, collected: 0 };
        row.orders += 1;
        const total = Number(o.total) || 0;
        row.gross += total;
        if (o.payment_status === 'paid') row.collected += total;
        buckets.set(bucket, row);
      }
      const series = [...buckets.values()].map((r) => ({ ...r, gross: round2(r.gross), collected: round2(r.collected) }))
        .sort((a, b) => a.bucket.localeCompare(b.bucket));
      return reply(res, 200, { range: { from: range.from.toISOString(), to: range.to.toISOString() }, group, series });
    }

    if (method === 'GET' && p === '/reports/top-products') {
      const g = guard(req, res); if (g) return g;
      let range; try { range = parseDateRange(url); } catch (e) { return fail(res, 400, e.message); }
      const rawLimit = url.searchParams.get('limit');
      let limit = 10;
      if (rawLimit !== null && rawLimit !== '') {
        const n = Number(rawLimit);
        if (!Number.isInteger(n) || n < 1 || n > 100) return fail(res, 400, 'limit must be an integer between 1 and 100.');
        limit = n;
      }
      const map = new Map();
      for (const e of ordersInRange(range)) {
        if (e.order.status === 'cancelled') continue;
        for (const item of e.items) {
          const row = map.get(item.product_id) || { product_id: item.product_id, name: item.name, qty: 0, revenue: 0 };
          row.qty += Number(item.qty) || 0;
          row.revenue += Number(item.line_total) || 0;
          if (item.name) row.name = item.name;
          map.set(item.product_id, row);
        }
      }
      const list = [...map.values()].map((r) => ({ ...r, revenue: round2(r.revenue) }))
        .sort((a, b) => b.revenue - a.revenue || String(a.product_id).localeCompare(String(b.product_id))).slice(0, limit);
      return reply(res, 200, { range: { from: range.from.toISOString(), to: range.to.toISOString() }, limit, products: list });
    }

    if (method === 'GET' && p === '/reports/low-stock') {
      const g = guard(req, res); if (g) return g;
      const rawThreshold = url.searchParams.get('threshold');
      let threshold = null;
      if (rawThreshold !== null && rawThreshold !== '') {
        const n = Number(rawThreshold);
        if (!Number.isInteger(n) || n < 0 || n > 100000) return fail(res, 400, 'threshold must be an integer between 0 and 100000.');
        threshold = n;
      }
      const items = inventory.filter((r) => (threshold === null
        ? Number(r.stock) <= Number(r.low_stock_threshold)
        : Number(r.stock) <= threshold))
        .map((r) => {
          const prod = products.find((x) => x.id === r.product_id);
          const stock = Number(r.stock);
          return {
            product_id: r.product_id, product_name: prod ? prod.name : r.product_id, variant: r.variant || '',
            stock, low_stock_threshold: Number(r.low_stock_threshold), out_of_stock: stock === 0
          };
        })
        .sort((a, b) => a.stock - b.stock || String(a.product_id).localeCompare(String(b.product_id)) || String(a.variant).localeCompare(String(b.variant)));
      return reply(res, 200, { threshold, items });
    }

    if (p === '/admin/inventory' && method === 'GET') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const productId = String(url.searchParams.get('product_id') || '').trim();
      const lowOnly = flagOn(url.searchParams.get('low_stock'));
      const outOnly = flagOn(url.searchParams.get('out_of_stock'));
      const rows = inventory.map((r) => invOut(r, true)).filter((row) => {
        if (productId && row.product_id !== productId) return false;
        if (lowOnly && !row.low_stock) return false;
        if (outOnly && !row.out_of_stock) return false;
        const prod = row.product || {};
        return qMatch(q, [row.product_id, row.variant, prod.name, prod.short_name]);
      }).sort((a, b) => String(a.product_id).localeCompare(String(b.product_id)) || String(a.variant).localeCompare(String(b.variant)));
      return reply(res, 200, { inventory: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if (method === 'POST' && p === '/admin/inventory/adjust') {
      const g = guard(req, res); if (g) return g;
      const body = await readBody(req);
      const pid = String(body.product_id || '').trim();
      if (!pid) return fail(res, 400, 'product_id is required.');
      const product = products.find((x) => x.id === pid);
      if (!product) return fail(res, 404, 'Product not found.', 'not_found');
      let variant;
      try { variant = normalizeVariant(product, body.variant); } catch (e) { return fail(res, 400, e.message); }
      if (body.delta === undefined || body.delta === null || body.delta === '') return fail(res, 400, 'delta is required.');
      const delta = Number(body.delta);
      if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 1000000) return fail(res, 400, 'delta must be a non-zero whole number between -1000000 and 1000000.');
      const row = inventory.find((r) => r.product_id === pid && (r.variant || '') === variant);
      if (!row) return fail(res, 404, 'This product/variant is not tracked yet. Use PUT /admin/inventory/:productId to start tracking it.', 'not_found');
      const available = Number(row.stock);
      if (available + delta < 0) return fail(res, 409, `Not enough stock for that adjustment; only ${available} on hand.`, 'insufficient_stock');
      row.stock = available + delta;
      row.updated_at = today();
      return reply(res, 200, { ok: true, inventory: invOut(row), stock: row.stock });
    }
    if ((m = p.match(/^\/admin\/inventory\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const productId = dec(m[1]);
      const product = products.find((x) => x.id === productId);
      if (method === 'GET') {
        if (!product) return fail(res, 404, 'Product not found.', 'not_found');
        const rows = inventory.filter((r) => r.product_id === productId)
          .sort((a, b) => String(a.variant || '').localeCompare(String(b.variant || '')))
          .map((r) => invOut(r, false));
        return reply(res, 200, { product: inventoryProduct(product), tracked: rows.length > 0, inventory: rows });
      }
      if (method === 'PUT') {
        if (!product) return fail(res, 404, 'Product not found.', 'not_found');
        const body = await readBody(req);
        let variant; let stock; let threshold;
        try {
          variant = normalizeVariant(product, body.variant);
          if (body.stock === undefined || body.stock === null || body.stock === '') throw new Error('stock is required.');
          stock = stockInt(body.stock, 'Stock', 1000000);
          const existing = inventory.find((r) => r.product_id === productId && (r.variant || '') === variant);
          threshold = body.low_stock_threshold === undefined || body.low_stock_threshold === null || body.low_stock_threshold === ''
            ? (existing ? Number(existing.low_stock_threshold) : 3)
            : stockInt(body.low_stock_threshold, 'Low-stock threshold', 1000000);
        } catch (e) { return fail(res, 400, e.message); }
        const existing = inventory.find((r) => r.product_id === productId && (r.variant || '') === variant);
        const now = today();
        let row;
        if (existing) {
          existing.stock = stock; existing.low_stock_threshold = threshold; existing.updated_at = now;
          row = existing;
        } else {
          row = { product_id: productId, variant, stock, low_stock_threshold: threshold, updated_at: now };
          inventory.push(row);
        }
        return reply(res, 200, { ok: true, inventory: invOut(row) });
      }
      if (method === 'PATCH') {
        if (!product) return fail(res, 404, 'Product not found.', 'not_found');
        const body = await readBody(req);
        let variant;
        try { variant = normalizeVariant(product, body.variant); } catch (e) { return fail(res, 400, e.message); }
        const hasStock = body.stock !== undefined && body.stock !== null && body.stock !== '';
        const hasThreshold = body.low_stock_threshold !== undefined && body.low_stock_threshold !== null && body.low_stock_threshold !== '';
        if (!hasStock && !hasThreshold) return fail(res, 400, 'Provide stock and/or low_stock_threshold.');
        const row = inventory.find((r) => r.product_id === productId && (r.variant || '') === variant);
        if (!row) return fail(res, 404, 'This product/variant is not tracked yet. Use PUT /admin/inventory/:productId to start tracking it.', 'not_found');
        try {
          if (hasStock) row.stock = stockInt(body.stock, 'Stock', 1000000);
          if (hasThreshold) row.low_stock_threshold = stockInt(body.low_stock_threshold, 'Low-stock threshold', 1000000);
        } catch (e) { return fail(res, 400, e.message); }
        row.updated_at = today();
        return reply(res, 200, { ok: true, inventory: invOut(row) });
      }
      if (method === 'DELETE') {
        const variantRaw = String(url.searchParams.get('variant') || '').trim();
        if (variantRaw.length > 120) return fail(res, 400, 'variant is too long.');
        const idx = inventory.findIndex((r) => r.product_id === productId && (r.variant || '') === variantRaw);
        if (idx === -1) return fail(res, 404, 'No tracked inventory row for that product/variant.', 'not_found');
        inventory.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted: productId, variant: variantRaw });
      }
    }

    if (p === '/coupons') {
      if (method === 'GET') {
        const g = guard(req, res); if (g) return g;
        const { limit, offset } = pageParams(url, 100, 500);
        const q = String(url.searchParams.get('q') || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
        const active = url.searchParams.get('is_active');
        const rows = coupons.filter((c) => {
          if (active !== null && active !== '' && c.is_active !== flagOn(active)) return false;
          return qMatch(q, [c.code]);
        }).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
        return reply(res, 200, { coupons: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
      }
      if (method === 'POST') {
        const g = guard(req, res); if (g) return g;
        const body = await readBody(req);
        let next;
        try { next = couponDto(body, null); } catch (e) { return fail(res, e.status || 400, e.message, e.code); }
        coupons.push(next);
        return reply(res, 201, next);
      }
    }
    if ((m = p.match(/^\/coupons\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = coupons.findIndex((c) => c.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'Coupon not found.', 'not_found');
      if (method === 'GET') return reply(res, 200, coupons[idx]);
      if (method === 'PATCH' || method === 'PUT') {
        const body = await readBody(req);
        let next;
        try { next = couponDto(body, coupons[idx]); } catch (e) { return fail(res, e.status || 400, e.message, e.code); }
        coupons[idx] = next;
        return reply(res, 200, next);
      }
      if (method === 'DELETE') {
        const deleted = coupons[idx].id;
        coupons.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted });
      }
    }

    if (p === '/admin/reviews' && method === 'GET') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const status = String(url.searchParams.get('status') || '').trim();
      const productId = String(url.searchParams.get('product_id') || '').trim();
      let rows = reviews.filter((r) => {
        if (status && r.status !== status) return false;
        if (productId && r.product_id !== productId) return false;
        return qMatch(q, [r.author_name, r.title, r.body, r.product_id, r.product_info && r.product_info.name]);
      });
      rows = rows.slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { reviews: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/admin\/reviews\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = reviews.findIndex((r) => r.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'Review not found.', 'not_found');
      if (method === 'GET') {
        const row = reviews[idx];
        return reply(res, 200, { review: Object.assign({}, row) });
      }
      if (method === 'PATCH') {
        const body = await readBody(req);
        const row = reviews[idx];
        const patch = {};
        if (body.status !== undefined) {
          const status = String(body.status).trim().toLowerCase();
          if (!REVIEW_STATUSES.includes(status)) return fail(res, 400, 'status must be pending, approved or rejected.');
          patch.status = status;
        }
        if (body.admin_note !== undefined) {
          const adminNote = String(body.admin_note || '').trim();
          if (adminNote.length > 500) return fail(res, 400, 'Admin note cannot exceed 500 characters.');
          patch.admin_note = adminNote;
        }
        if (body.rating !== undefined) {
          const rating = Number(body.rating);
          if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail(res, 400, 'rating must be an integer between 1 and 5.');
          patch.rating = rating;
        }
        if (body.title !== undefined) {
          const title = String(body.title || '').trim();
          if (title.length > 120) return fail(res, 400, 'Title cannot exceed 120 characters.');
          patch.title = title;
        }
        if (body.body !== undefined) {
          const text = String(body.body || '').trim();
          if (text.length > 2000) return fail(res, 400, 'Review cannot exceed 2000 characters.');
          patch.body = text;
        }
        if (body.author_name !== undefined) {
          const name = String(body.author_name || '').trim();
          if (!name) return fail(res, 400, 'author_name cannot be empty.');
          if (name.length > 80) return fail(res, 400, 'Author name cannot exceed 80 characters.');
          patch.author_name = name;
        }
        if (Object.keys(patch).length > 0) {
          Object.assign(row, patch);
          row.updated_at = today();
        }
        return reply(res, 200, { review: row });
      }
      if (method === 'DELETE') {
        const deleted = reviews[idx].id;
        reviews.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted });
      }
    }

    if (p === '/returns') {
      if (method === 'GET') {
        const g = guard(req, res); if (g) return g;
        const { limit, offset } = pageParams(url, 50);
        const q = String(url.searchParams.get('q') || '').trim();
        const status = String(url.searchParams.get('status') || '').trim();
        const orderId = String(url.searchParams.get('order_id') || '').trim();
        const email = String(url.searchParams.get('email') || '').trim().toLowerCase();
        const rows = returns.filter((r) => {
          if (status && r.status !== status) return false;
          if (orderId && r.order_id !== orderId) return false;
          if (email && String(r.email || '').toLowerCase() !== email) return false;
          return qMatch(q, [r.return_no, r.email, r.reason]);
        }).map(returnWithOrder).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
        return reply(res, 200, { returns: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
      }
    }
    if ((m = p.match(/^\/returns\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = returns.findIndex((r) => r.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'Return not found.', 'not_found');
      if (method === 'GET') {
        const entry = orders.find((e) => e.id === returns[idx].order_id) || null;
        return reply(res, 200, { return: Object.assign({}, returns[idx]), order: entry ? entry.order : null });
      }
      if (method === 'PATCH') {
        const body = await readBody(req);
        const row = returns[idx];
        const entry = orders.find((e) => e.id === row.order_id) || null;
        const order = entry ? entry.order : null;
        let newStatus = null;
        if (body.status !== undefined) {
          const status = String(body.status).trim().toLowerCase();
          if (!Object.prototype.hasOwnProperty.call(RETURN_TRANSITIONS, status)) {
            return fail(res, 400, 'Unknown return status. Use one of: ' + Object.keys(RETURN_TRANSITIONS).join(', ') + '.');
          }
          if (status !== row.status) {
            if (!(RETURN_TRANSITIONS[row.status] || []).includes(status)) {
              return fail(res, 409, `Cannot change a return from "${row.status}" to "${status}".`, 'invalid_transition');
            }
            newStatus = status;
          }
        }
        const patch = {};
        const now = today();
        if (newStatus) patch.status = newStatus;
        if (body.admin_note !== undefined) {
          const adminNote = String(body.admin_note ?? '').trim();
          if (adminNote.length > 1000) return fail(res, 400, 'Admin note cannot exceed 1000 characters.');
          patch.admin_note = adminNote;
        }
        if (body.refund_reference !== undefined) {
          const ref = String(body.refund_reference ?? '').trim();
          if (ref.length > 120) return fail(res, 400, 'Refund reference cannot exceed 120 characters.');
          patch.refund_reference = ref || null;
        }
        if (newStatus === 'rejected' || newStatus === 'cancelled') patch.resolved_at = now;
        const item = row.order_item_id && entry ? (entry.items.find((it) => it.id === row.order_item_id) || null) : null;
        let updatedOrder = null;
        if (newStatus === 'received' && item) {
          const invRow = inventory.find((r) => r.product_id === item.product_id && (r.variant || '') === (item.variant || ''));
          if (invRow) { invRow.stock = Number(invRow.stock) + Number(item.qty || 0); invRow.updated_at = now; }
        }
        if (newStatus === 'refunded') {
          if (!order) return fail(res, 404, 'Order not found.', 'not_found');
          if (!['paid', 'partially_refunded'].includes(order.payment_status)) {
            return fail(res, 409, 'This order has no captured payment to refund.', 'no_payment_to_refund');
          }
          let provided;
          try { provided = numOrNull(body.refund_amount, 'refund_amount', 0.01); } catch (e) { return fail(res, 400, e.message); }
          const fallback = row.refund_amount !== null && row.refund_amount !== undefined
            ? Number(row.refund_amount)
            : (item ? Number(item.line_total) : Number(order.total));
          const refundAmount = provided ?? fallback;
          if (refundAmount > Number(order.total) + 0.001) return fail(res, 400, 'refund_amount cannot exceed the order total.');
          const alreadyRefunded = returns
            .filter((r) => r.order_id === row.order_id && r.status === 'refunded' && r.id !== row.id)
            .reduce((sum, r) => sum + Number(r.refund_amount ?? 0), 0);
          if (alreadyRefunded + refundAmount > Number(order.total) + 0.001) {
            return fail(res, 409, 'Refunds already issued on this order would make the new refund exceed the order total.', 'refund_exceeds_total');
          }
          patch.refund_amount = round2(refundAmount);
          patch.resolved_at = now;
          const fullOrder = refundAmount >= Number(order.total) - 0.001;
          order.payment_status = fullOrder ? 'refunded' : 'partially_refunded';
          if (row.order_item_id === null && ['shipped', 'delivered'].includes(order.status)) order.status = 'returned';
          order.updated_at = now;
          updatedOrder = order;
          if (entry.payment && ['captured', 'verified'].includes(entry.payment.status)) {
            entry.payment.status = refundAmount >= Number(entry.payment.amount) - 0.001 ? 'refunded' : 'partially_refunded';
            entry.payment.updated_at = now;
          }
        }
        if (Object.keys(patch).length === 0) {
          return reply(res, 200, { ok: true, changed: false, return: Object.assign({}, row) });
        }
        Object.assign(row, patch);
        row.updated_at = now;
        const payload = { ok: true, changed: newStatus !== null, return: Object.assign({}, row) };
        if (updatedOrder) payload.order = updatedOrder;
        return reply(res, 200, payload);
      }
    }

    if (p === '/repair-requests' && method === 'GET') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const status = String(url.searchParams.get('status') || '').trim();
      const craft = String(url.searchParams.get('craft') || '').trim();
      const email = String(url.searchParams.get('email') || '').trim().toLowerCase();
      const rows = repairs.filter((r) => {
        if (status && r.status !== status) return false;
        if (craft && r.craft !== craft) return false;
        if (email && String(r.email || '').toLowerCase() !== email) return false;
        return qMatch(q, [r.repair_no, r.name, r.item, r.issue, r.email, r.phone, r.order_no]);
      }).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { repair_requests: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/repair-requests\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = repairs.findIndex((r) => r.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'Repair request not found.', 'not_found');
      if (method === 'GET') return reply(res, 200, { repair: repairs[idx] });
      if (method === 'PATCH') {
        const body = await readBody(req);
        const row = repairs[idx];
        let newStatus = null;
        if (body.status !== undefined) {
          const status = String(body.status).trim().toLowerCase();
          if (!Object.prototype.hasOwnProperty.call(REPAIR_TRANSITIONS, status)) {
            return fail(res, 400, 'Unknown repair status. Use one of: ' + Object.keys(REPAIR_TRANSITIONS).join(', ') + '.');
          }
          if (status !== row.status) {
            if (!(REPAIR_TRANSITIONS[row.status] || []).includes(status)) {
              return fail(res, 409, `Cannot change a repair request from "${row.status}" to "${status}".`, 'invalid_transition');
            }
            newStatus = status;
          }
        }
        const patch = {};
        const now = today();
        if (newStatus) {
          patch.status = newStatus;
          if (REPAIR_RESOLVED.has(newStatus)) patch.resolved_at = now;
        }
        if (body.admin_note !== undefined) {
          const adminNote = String(body.admin_note ?? '').trim();
          if (adminNote.length > 1000) return fail(res, 400, 'Admin note cannot exceed 1000 characters.');
          patch.admin_note = adminNote;
        }
        if (body.quote_amount !== undefined) {
          let quote;
          try { quote = numOrNull(body.quote_amount, 'quote_amount', 0, 10000000); } catch (e) { return fail(res, 400, e.message); }
          patch.quote_amount = quote === null ? null : round2(quote);
        }
        if (Object.keys(patch).length === 0) {
          return reply(res, 200, { ok: true, changed: false, repair: repairs[idx] });
        }
        Object.assign(row, patch);
        row.updated_at = now;
        return reply(res, 200, { ok: true, changed: newStatus !== null, repair: row });
      }
      if (method === 'DELETE') {
        const deleted = repairs[idx].id;
        repairs.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted });
      }
    }

    if (p === '/contact-messages' && method === 'GET') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const status = String(url.searchParams.get('status') || '').trim();
      let rows = messages.filter((x) => {
        if (status && x.status !== status) return false;
        return qMatch(q, [x.name, x.email, x.phone, x.subject, x.message]);
      }).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { messages: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/contact-messages\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = messages.findIndex((x) => x.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'Message not found.', 'not_found');
      if (method === 'GET') return reply(res, 200, { message: messages[idx] });
      if (method === 'PATCH') {
        const body = await readBody(req);
        const row = messages[idx];
        const patch = {};
        if (body.status !== undefined) {
          const status = String(body.status).trim().toLowerCase();
          if (!CONTACT_STATUSES.includes(status)) return fail(res, 400, 'status must be one of: ' + CONTACT_STATUSES.join(', ') + '.');
          patch.status = status;
        }
        if (body.admin_note !== undefined) {
          const adminNote = String(body.admin_note ?? '').trim();
          if (adminNote.length > 1000) return fail(res, 400, 'Admin note cannot exceed 1000 characters.');
          patch.admin_note = adminNote;
        }
        if (Object.keys(patch).length === 0) return reply(res, 200, { message: row });
        Object.assign(row, patch);
        row.updated_at = today();
        return reply(res, 200, { message: row });
      }
      if (method === 'DELETE') {
        const deleted = messages[idx].id;
        messages.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted });
      }
    }

    if (p === '/payments' && method === 'GET') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const status = String(url.searchParams.get('status') || '').trim();
      const provider = String(url.searchParams.get('provider') || '').trim();
      const orderId = String(url.searchParams.get('order_id') || '').trim();
      const rows = orders.map((e) => {
        const pay = fullPayment(e.payment);
        return Object.assign({}, pay, {
          order_info: orderBrief(e.order),
          customer_name: e.order.customer_name,
          order_no: e.order.order_no
        });
      }).filter((row) => {
        if (status && row.status !== status) return false;
        if (provider && row.provider !== provider) return false;
        if (orderId && row.order_id !== orderId) return false;
        return qMatch(q, [row.id, row.order_no, row.customer_name, row.order_info && row.order_info.email, row.order_id, row.utr, row.bank_reference, row.upi_id]);
      }).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { payments: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/payments\/([^/]+)(?:\/(verify|fail|refund))?$/))) {
      const g = guard(req, res); if (g) return g;
      const id = dec(m[1]);
      const action = m[2] || '';
      const entry = orders.find((e) => e.payment && e.payment.id === id);
      if (!entry) return fail(res, 404, 'Payment not found.', 'not_found');
      const payload = () => ({ payment: fullPayment(entry.payment), order_info: orderBrief(entry.order) });
      if (!action && method === 'GET') {
        return reply(res, 200, { payment: fullPayment(entry.payment), order: entry.order });
      }
      if (action === 'verify' && method === 'POST') {
        const body = await readBody(req);
        const pay = entry.payment;
        if (['verified', 'captured', 'refunded', 'partially_refunded'].includes(pay.status) || entry.order.payment_status === 'paid') {
          return reply(res, 200, { ok: true, already: true, order: entry.order, payment: fullPayment(pay) });
        }
        if (entry.order.status === 'cancelled') {
          return fail(res, 409, 'This order has been cancelled. It cannot be marked paid.', 'order_cancelled');
        }
        const note = String(body.note ?? body.admin_note ?? '').trim();
        if (note.length > 500) return fail(res, 400, 'Note cannot exceed 500 characters.');
        const now = today();
        pay.status = 'verified';
        pay.verified_at = now;
        pay.verified_by = admin.id;
        if (note) pay.notes = appendNote(pay.notes, note);
        pay.updated_at = now;
        entry.order.payment_status = 'paid';
        if (entry.order.status === 'placed') entry.order.status = 'confirmed';
        entry.order.updated_at = now;
        return reply(res, 200, { ok: true, order: entry.order, payment: fullPayment(pay) });
      }
      if (action === 'fail' && method === 'POST') {
        const body = await readBody(req);
        const pay = entry.payment;
        if (['captured', 'verified', 'refunded', 'partially_refunded'].includes(pay.status) || entry.order.payment_status === 'paid') {
          return fail(res, 409, 'A completed payment cannot be marked failed; refund it instead.', 'invalid_transition');
        }
        const note = String(body.note ?? body.admin_note ?? '').trim();
        if (note.length > 500) return fail(res, 400, 'Note cannot exceed 500 characters.');
        const now = today();
        pay.status = 'failed';
        pay.verified_by = admin.id;
        pay.verified_at = now;
        if (note) pay.notes = appendNote(pay.notes, 'Marked failed: ' + note);
        pay.updated_at = now;
        if (['pending', 'pending_verification'].includes(entry.order.payment_status)) entry.order.payment_status = 'failed';
        entry.order.updated_at = now;
        return reply(res, 200, { ok: true, order: entry.order, payment: fullPayment(pay) });
      }
      if (action === 'refund' && method === 'POST') {
        const body = await readBody(req);
        const pay = entry.payment;
        if (!['verified', 'captured'].includes(pay.status)) {
          return fail(res, 409, 'Only a verified or captured payment can be refunded.', 'invalid_transition');
        }
        let parsed;
        try { parsed = numOrNull(body.amount, 'amount', 0.01); } catch (e) { return fail(res, 400, e.message); }
        const amount = parsed ?? Number(pay.amount);
        if (amount > Number(pay.amount) + 0.001) return fail(res, 400, 'Refund amount cannot exceed the payment amount.');
        const reference = String(body.reference ?? body.refund_reference ?? '').trim();
        if (reference.length > 120) return fail(res, 400, 'Reference cannot exceed 120 characters.');
        const note = String(body.note ?? '').trim();
        if (note.length > 500) return fail(res, 400, 'Note cannot exceed 500 characters.');
        const full = amount >= Number(pay.amount) - 0.001;
        const line = 'Refund ' + money(amount) + (reference ? ' (ref ' + reference + ')' : '') + (note ? ' \u2014 ' + note : '');
        const now = today();
        pay.status = full ? 'refunded' : 'partially_refunded';
        pay.refund_amount = round2(amount);
        pay.refund_reference = reference || pay.refund_reference || null;
        pay.notes = appendNote(pay.notes, line);
        pay.updated_at = now;
        entry.order.payment_status = amount >= Number(entry.order.total) - 0.001 ? 'refunded' : 'partially_refunded';
        entry.order.updated_at = now;
        return reply(res, 200, { ok: true, payment: fullPayment(pay), order: entry.order });
      }
    }

    if (method === 'GET' && p === '/admin/users') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const role = String(url.searchParams.get('role') || '').trim();
      const active = url.searchParams.get('is_active');
      let rows = users.filter((u) => {
        if (role && u.role !== role) return false;
        if (active !== null && active !== '' && (u.is_active !== false) !== ['1', 'true'].includes(active)) return false;
        return qMatch(q, [u.email, u.full_name, u.phone]);
      }).map(userOut).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { users: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if (method === 'POST' && p === '/admin/users') {
      const g = guard(req, res); if (g) return g;
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Email must be a valid email address.');
      const password = typeof body.password === 'string' ? body.password : '';
      if (password.length < 8 || password.length > 72) return fail(res, 400, 'Password must be 8-72 characters.');
      const role = String(body.role || 'admin').toLowerCase();
      if (!['admin', 'customer'].includes(role)) return fail(res, 400, 'Role must be admin or customer.');
      if (users.some((u) => u.email.toLowerCase() === email)) return fail(res, 409, 'An account with that email already exists.', 'conflict');
      const phone = String(body.phone || '').trim() || null;
      if (phone && (phone.replace(/\D/g, '').length < 10 || phone.replace(/\D/g, '').length > 15)) return fail(res, 400, 'Phone must be a valid phone number.');
      const now = today();
      const row = { id: 'u-' + String(1100 + (++userSeq)), email, full_name: String(body.full_name || '').trim(), phone, role, is_active: true, created_at: now, updated_at: now };
      users.push(row);
      return reply(res, 201, { user: userOut(row), created_by: admin.id });
    }
    if ((m = p.match(/^\/admin\/users\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const idx = users.findIndex((u) => u.id === dec(m[1]));
      if (idx === -1) return fail(res, 404, 'User not found.', 'not_found');
      const target = users[idx];
      if (method === 'GET') {
        const orderCount = orders.filter((e) => e.order.email.toLowerCase() === target.email.toLowerCase() || e.order.user_id === target.id).length;
        return reply(res, 200, { user: Object.assign({}, userOut(target), { orders: orderCount }) });
      }
      if (method === 'PATCH') {
        const body = await readBody(req);
        if ((target.role === 'superadmin' || ADMIN_EMAILS.has(target.email.toLowerCase())) && (body.role !== undefined || body.is_active !== undefined || body.delete !== undefined)) {
          return fail(res, 403, 'Superadmin accounts are managed through ADMIN_EMAILS / the database.', 'forbidden');
        }
        if (body.role !== undefined) {
          const role = String(body.role).toLowerCase();
          if (!['customer', 'admin'].includes(role)) return fail(res, 400, 'Role must be customer or admin.');
          if (target.id === admin.id && role !== target.role) return fail(res, 400, 'You cannot change your own role.');
          target.role = role;
        }
        if (body.is_active !== undefined) {
          const active = Boolean(body.is_active);
          if (target.id === admin.id && !active) return fail(res, 400, 'You cannot deactivate your own account.');
          target.is_active = active;
        }
        if (body.full_name !== undefined) target.full_name = String(body.full_name || '').trim();
        if (body.phone !== undefined) {
          const phone = String(body.phone || '').trim() || null;
          if (phone && (phone.replace(/\D/g, '').length < 10 || phone.replace(/\D/g, '').length > 15)) return fail(res, 400, 'Phone must be a valid phone number.');
          target.phone = phone;
        }
        target.updated_at = today();
        return reply(res, 200, { user: userOut(target) });
      }
      if (method === 'DELETE') {
        if (target.role === 'superadmin' || ADMIN_EMAILS.has(target.email.toLowerCase())) return fail(res, 403, 'Superadmin accounts cannot be deleted through the admin panel.', 'forbidden');
        if (target.id === admin.id) return fail(res, 400, 'You cannot delete your own account.');
        const deleted = target.id;
        users.splice(idx, 1);
        return reply(res, 200, { ok: true, deleted });
      }
    }

    if (method === 'GET' && p === '/orders') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const q = String(url.searchParams.get('q') || '').trim();
      const status = String(url.searchParams.get('status') || '').trim();
      const payStatus = String(url.searchParams.get('payment_status') || '').trim();
      const payMethod = String(url.searchParams.get('payment_method') || '').trim();
      const emailFilter = String(url.searchParams.get('email') || '').trim().toLowerCase();
      const from = url.searchParams.get('from');
      const to = url.searchParams.get('to');
      const fromD = from ? new Date(from + (/T/.test(from) ? '' : 'T00:00:00')) : null;
      const toD = to ? new Date(to + (/T/.test(to) ? '' : 'T23:59:59.999')) : null;
      const rows = orders.map((e) => e.order).filter((o) => {
        if (status && o.status !== status) return false;
        if (payStatus && o.payment_status !== payStatus) return false;
        if (payMethod && o.payment_method !== payMethod) return false;
        if (emailFilter && String(o.email || '').toLowerCase() !== emailFilter) return false;
        const t = new Date(o.placed_at).getTime();
        if (fromD && t < fromD.getTime()) return false;
        if (toD && t > toD.getTime()) return false;
        return qMatch(q, [o.order_no, o.customer_name, o.email, o.phone]);
      }).sort((a, b) => String(b.placed_at).localeCompare(String(a.placed_at)));
      return reply(res, 200, { orders: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/orders\/([^/]+)(?:\/(status|cancel|shipment))?$/))) {
      const g = guard(req, res); if (g) return g;
      const entry = findOrder(m[1]);
      if (!entry) return fail(res, 404, 'Order not found.', 'not_found');
      const action = m[2] || '';
      if (!action && method === 'GET') {
        const orderReturns = returns.filter((r) => r.order_id === entry.id);
        return reply(res, 200, { order: entry.order, items: entry.items, payment: entry.payment || null, shipment: entry.shipment || entry.order.shipment || null, returns: orderReturns, instructions: null });
      }
      if (!action && method === 'PATCH') {
        const body = await readBody(req);
        if (body.notes === undefined && body.admin_notes === undefined) return fail(res, 400, 'notes is required.');
        const notesRaw = body.admin_notes !== undefined ? body.admin_notes : body.notes;
        const notes = String(notesRaw ?? '').trim();
        if (notes.length > 1000) return fail(res, 400, 'Notes cannot exceed 1000 characters.');
        entry.order.admin_notes = notes;
        entry.order.updated_at = today();
        return reply(res, 200, { order: entry.order });
      }
      if (!action && method === 'DELETE') {
        if (entry.order.status !== 'cancelled') return fail(res, 409, 'Only cancelled orders can be deleted. Cancel the order first.', 'order_not_deletable');
        const deleted = entry.order.id;
        orders.splice(orders.indexOf(entry), 1);
        return reply(res, 200, { ok: true, deleted });
      }
      if (action === 'status' && method === 'PATCH') {
        const body = await readBody(req);
        const status = String(body.status || '').trim().toLowerCase();
        if (!status) return fail(res, 400, 'status is required.');
        if (body.note !== undefined && body.note !== null && String(body.note).trim().length > 500) return fail(res, 400, 'Note cannot exceed 500 characters.');
        let result;
        try { result = setOrderStatus(entry, status, body.note ?? null); } catch (e) { return fail(res, e.status || 409, e.message, e.code); }
        return reply(res, 200, { order: result.order, changed: result.changed, previous_status: result.previous_status });
      }
      if (action === 'cancel' && method === 'POST') {
        const prev = entry.order.status;
        if (prev === 'cancelled') return reply(res, 200, { ok: true, changed: false, order: entry.order });
        if (['shipped', 'delivered', 'returned'].includes(prev)) {
          return fail(res, 409, 'This order has already shipped. Please request a return instead.', 'invalid_transition');
        }
        const body = await readBody(req);
        const reason = String(body.reason ?? body.note ?? '').trim();
        if (reason.length > 400) return fail(res, 400, 'Reason cannot exceed 400 characters.');
        const note = reason ? `Cancelled by customer: ${reason}` : 'Cancelled by customer';
        let result;
        try { result = setOrderStatus(entry, 'cancelled', note); } catch (e) { return fail(res, e.status || 409, e.message, e.code); }
        return reply(res, 200, { ok: true, changed: result.changed, order: result.order });
      }
      if (action === 'shipment' && method === 'GET') {
        const shipment = entry.shipment || entry.order.shipment || null;
        if (!shipment) return fail(res, 404, 'No shipment exists for this order yet.', 'not_found');
        return reply(res, 200, { shipment, order: { id: entry.order.id, order_no: entry.order.order_no, status: entry.order.status } });
      }
      if (action === 'shipment' && method === 'POST') {
        const body = await readBody(req);
        const o = entry.order;
        if (o.status === 'cancelled') return fail(res, 409, 'This order has been cancelled.', 'order_cancelled');
        if (o.status === 'returned') return fail(res, 409, 'This order is marked as returned.', 'invalid_transition');
        if (['shipped', 'delivered'].includes(o.status)) return fail(res, 409, 'This order has already been shipped.', 'invalid_transition');
        const codCollectOnDelivery = o.payment_method === 'cod' && o.payment_status === 'pending';
        if (o.payment_status !== 'paid' && !codCollectOnDelivery) {
          return fail(res, 409, 'Only paid orders (or cash on delivery orders with cash due on delivery) can be shipped. Verify the payment first.', 'payment_required');
        }
        const existing = entry.shipment || o.shipment;
        if (existing) return fail(res, 409, 'A shipment already exists for this order. Update it instead.', 'shipment_exists');
        const strField = (v, max, label) => {
          const s = String(v ?? '').trim();
          if (s.length > max) throw new Error(label + ' cannot exceed ' + max + ' characters.');
          return s;
        };
        let carrier; let trackingNumber; let trackingUrl; let notes;
        try {
          carrier = strField(body.carrier ?? body.courier, 100, 'Carrier');
          trackingNumber = strField(body.tracking_number ?? body.trackingNumber ?? body.awb, 120, 'Tracking number');
          trackingUrl = strField(body.tracking_url ?? body.trackingUrl, 1000, 'Tracking URL');
          notes = strField(body.notes, 1000, 'Notes');
        } catch (e) { return fail(res, 400, e.message); }
        if (trackingUrl && !/^https?:\/\/\S+$/i.test(trackingUrl)) return fail(res, 400, 'tracking_url must be a valid http(s) link.');
        const status = String(body.status ?? '').trim().toLowerCase() || 'in_transit';
        if (!CREATE_SHIPMENT_STATUSES.includes(status)) {
          return fail(res, 400, 'status must be one of: ' + CREATE_SHIPMENT_STATUSES.join(', ') + ' when creating a shipment.');
        }
        if (!trackingNumber && !trackingUrl && status !== 'pending' && status !== 'ready') {
          return fail(res, 400, 'Add a tracking number or tracking URL so the customer can follow the parcel.');
        }
        const now = today();
        shipmentSeq += 1;
        const shipment = {
          id: 'shp-' + shipmentSeq, order_id: o.id, carrier, tracking_number: trackingNumber,
          tracking_url: trackingUrl, status, shipped_at: now, delivered_at: null,
          notes, created_at: now, updated_at: now
        };
        syncShipment(entry, shipment);
        let result;
        try { result = setOrderStatus(entry, 'shipped', null); } catch (e) { entry.shipment = null; o.shipment = null; return fail(res, e.status || 409, e.message, e.code); }
        return reply(res, 201, { order: result.order, shipment });
      }
    }

    if (method === 'GET' && p === '/shipments') {
      const g = guard(req, res); if (g) return g;
      const { limit, offset } = pageParams(url, 50);
      const status = String(url.searchParams.get('status') || '').trim();
      const orderId = String(url.searchParams.get('order_id') || '').trim();
      const rows = [];
      for (const entry of orders) {
        const shipment = entry.shipment || entry.order.shipment;
        if (!shipment) continue;
        if (status && shipment.status !== status) continue;
        if (orderId && shipment.order_id !== orderId) continue;
        rows.push(Object.assign({}, shipment, {
          order_info: {
            order_no: entry.order.order_no, customer_name: entry.order.customer_name,
            email: entry.order.email, status: entry.order.status, payment_status: entry.order.payment_status
          }
        }));
      }
      rows.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
      return reply(res, 200, { shipments: rows.slice(offset, offset + limit), total: rows.length, limit, offset });
    }
    if ((m = p.match(/^\/shipments\/([^/]+)$/))) {
      const g = guard(req, res); if (g) return g;
      const found = findShipment(m[1]);
      if (!found) return fail(res, 404, 'Shipment not found.', 'not_found');
      const { entry, shipment } = found;
      if (method === 'GET') {
        return reply(res, 200, { shipment, order: { id: entry.order.id, order_no: entry.order.order_no, status: entry.order.status } });
      }
      if (method === 'PATCH') {
        const body = await readBody(req);
        const patch = {};
        const strField = (v, max, label) => {
          const s = String(v ?? '').trim();
          if (s.length > max) throw new Error(label + ' cannot exceed ' + max + ' characters.');
          return s;
        };
        try {
          if (body.carrier !== undefined) patch.carrier = strField(body.carrier, 100, 'Carrier');
          if (body.tracking_number !== undefined || body.trackingNumber !== undefined) {
            patch.tracking_number = strField(body.tracking_number ?? body.trackingNumber, 120, 'Tracking number');
          }
          if (body.tracking_url !== undefined || body.trackingUrl !== undefined) {
            const urlVal = strField(body.tracking_url ?? body.trackingUrl, 1000, 'Tracking URL');
            if (urlVal && !/^https?:\/\/\S+$/i.test(urlVal)) throw new Error('tracking_url must be a valid http(s) link.');
            patch.tracking_url = urlVal;
          }
          if (body.notes !== undefined) patch.notes = strField(body.notes, 1000, 'Notes');
        } catch (e) { return fail(res, 400, e.message); }
        const statusInput = body.shipment_status !== undefined ? body.shipment_status : body.status;
        let nextStatus = null;
        if (statusInput !== undefined) {
          const status = String(statusInput ?? '').trim().toLowerCase();
          if (!SHIPMENT_STATUSES.includes(status)) {
            return fail(res, 400, 'Unknown shipment status. Use one of: ' + SHIPMENT_STATUSES.join(', ') + '.');
          }
          if (status !== shipment.status) {
            if (TERMINAL_SHIPMENT_STATUSES.includes(shipment.status)) {
              return fail(res, 409, `A shipment that is ${shipment.status} cannot be changed.`, 'invalid_transition');
            }
            const fromIdx = SHIPMENT_CHAIN.indexOf(shipment.status);
            const toIdx = SHIPMENT_CHAIN.indexOf(status);
            if (fromIdx !== -1 && toIdx !== -1 && toIdx < fromIdx) {
              return fail(res, 409, `A shipment cannot move back from "${shipment.status}" to "${status}".`, 'invalid_transition');
            }
            nextStatus = status;
            patch.status = status;
          }
        }
        if (nextStatus === 'delivered') {
          if (entry.order.status === 'cancelled') return fail(res, 409, 'This order has been cancelled.', 'order_cancelled');
          if (!['shipped', 'delivered'].includes(entry.order.status)) return fail(res, 409, 'Only a shipped order can be marked delivered.', 'invalid_transition');
          patch.delivered_at = shipment.delivered_at || today();
          try { setOrderStatus(entry, 'delivered', null); } catch (e) { return fail(res, e.status || 409, e.message, e.code); }
        }
        if (nextStatus && ['picked_up', 'in_transit', 'out_for_delivery'].includes(nextStatus) && entry.order.status === 'packed') {
          try { setOrderStatus(entry, 'shipped', null); } catch (e) { return fail(res, e.status || 409, e.message, e.code); }
        }
        if (Object.keys(patch).length > 0) {
          const now = today();
          Object.assign(shipment, patch);
          shipment.updated_at = now;
        }
        syncShipment(entry, shipment);
        return reply(res, 200, { shipment, order: entry.order });
      }
    }

    return null;
  };
  handleAdmin.state = {
    users,
    coupons,
    returns,
    reviews,
    repairs,
    messages,
    inventory,
    orders,
    nextReturnSeq: () => {
      returnSeq += 1;
      return returnSeq;
    },
    shortDate,
    today,
    daysAgo,
    findOrder
  };
  return handleAdmin;
}
