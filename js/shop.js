/* eccomart: giỏ hàng + hiển thị sản phẩm từ js/products.js.
   Giỏ hàng lưu trên trình duyệt (localStorage). Đây là bản demo: chưa thu tiền thật. */
(function () {
    var CART_KEY = 'eccomart_cart_v1';
    var ORDER_KEY = 'eccomart_last_order';
    var PRODUCTS = window.ECCO_PRODUCTS || [];
    var CATS = window.ECCO_CATEGORIES || [];

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function fmt(n) {
        if (n == null) return '[cập nhật giá]';
        return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
    }
    /* Giá sau giảm: p.discount là % giảm (số nguyên 1-99). Làm tròn đến 100đ. */
    function salePrice(p, u) {
        if (u.price == null) return null;
        var d = Number(p.discount) || 0;
        if (d <= 0) return u.price;
        return Math.round(u.price * (100 - d) / 100 / 100) * 100;
    }
    function priceHTML(p, u) {
        if (u.price == null) return '<span class="eco-price">[cập nhật giá]</span>';
        var sale = salePrice(p, u);
        if (sale === u.price) return '<span class="eco-price">' + fmt(u.price) + '</span>';
        return '<span class="eco-price-box">' +
            '<span class="eco-price">' + fmt(sale) + '</span>' +
            '<span class="eco-price-sub"><del class="eco-price--old">' + fmt(u.price) + '</del>' +
            '<span class="eco-save">Tiết kiệm ' + fmt(u.price - sale) + '</span></span>' +
            '</span>';
    }
    function badgeHTML(p) {
        var d = Number(p.discount) || 0;
        return d > 0 ? '<span class="eco-discount">-' + d + '%</span>' : '';
    }
    /* Danh sách ảnh (tối đa 5). Ảnh đầu tiên là ảnh chính; dữ liệu cũ chỉ có p.image vẫn chạy. */
    function imagesOf(p) {
        if (p.images && p.images.length) return p.images.slice(0, 5);
        return p.image ? [p.image] : [];
    }
    function byId(id) {
        for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
        return null;
    }
    function unitOf(p, unitId) {
        for (var i = 0; i < p.units.length; i++) if (p.units[i].id === unitId) return p.units[i];
        return p.units[0];
    }
    function catName(key) {
        for (var i = 0; i < CATS.length; i++) if (CATS[i].key === key) return CATS[i].name;
        return '';
    }
    function query(name) {
        var m = new RegExp('[?&]' + name + '=([^&]*)').exec(window.location.search);
        return m ? decodeURIComponent(m[1]) : '';
    }

    /* ---------- Giỏ hàng ---------- */
    function readCart() {
        try {
            var c = JSON.parse(window.localStorage.getItem(CART_KEY));
            return Array.isArray(c) ? c : [];
        } catch (e) { return []; }
    }
    function writeCart(c) {
        try { window.localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) { /* trình duyệt chặn lưu */ }
    }
    /* Mỗi dòng trong giỏ đều được hiển thị. Dòng trỏ tới sản phẩm hoặc đơn vị đã không còn
       (stale = true) vẫn hiện để khách xoá, nhưng không tính tiền và không cho thanh toán. */
    function cartLines() {
        return readCart().map(function (l) {
            var p = byId(l.id);
            if (!p) {
                return { id: l.id, unit: l.unit, label: '', name: 'Sản phẩm không còn bán', image: null, price: 0, qty: l.qty, stale: true };
            }
            var u = unitOf(p, l.unit);
            var stale = u.id !== l.unit;
            return { id: p.id, unit: l.unit, label: stale ? 'Đơn vị không còn bán' : u.label, name: p.name, image: p.image, price: stale ? 0 : (salePrice(p, u) || 0), qty: l.qty, stale: stale };
        });
    }
    function hasStaleLines() {
        return cartLines().some(function (l) { return l.stale; });
    }
    function cartTotal() {
        return cartLines().reduce(function (s, l) { return l.stale ? s : s + l.price * l.qty; }, 0);
    }
    function cartCount() {
        return cartLines().reduce(function (s, l) { return s + l.qty; }, 0);
    }
    function updateHeader() {
        var n = cartCount();
        document.querySelectorAll('[data-cart-count]').forEach(function (e) { e.textContent = n; });
        document.querySelectorAll('[data-cart-total]').forEach(function (e) { e.textContent = fmt(cartTotal()); });
    }
    
function addToCart(pid, unitId, qty) {
    var p = byId(pid);
    if (!p) return false;

    var u = unitOf(p, unitId);
    if (u.price == null) {
        toast('Sản phẩm này chưa có giá, vui lòng liên hệ cửa hàng.');
        return false;
    }

    var c = readCart();
    var line = null;

    c.forEach(function (l) {
        if (l.id === pid && l.unit === u.id) line = l;
    });

    if (line) line.qty += qty;
    else c.push({ id: pid, unit: u.id, qty: qty });

    writeCart(c);
    updateHeader();

    return true;
}

    function setQty(pid, unitId, qty) {
        var c = readCart().filter(function (l) {
            return !(l.id === pid && l.unit === unitId) || qty > 0;
        }).map(function (l) {
            if (l.id === pid && l.unit === unitId) l.qty = qty;
            return l;
        });
        writeCart(c);
        updateHeader();
    }

    /* ---------- Thông báo nhỏ ---------- */
    var toastTimer;
    function toast(msg) {
        var el = document.getElementById('eco-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'eco-toast';
            el.className = 'eco-toast';
            el.setAttribute('role', 'status');
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2200);
    }

    /* ---------- Thẻ sản phẩm ---------- */
    function cardHTML(p, colClass) {
        var u = p.units[0];
        var imgs = imagesOf(p);
        var pic = imgs.length
            ? '<img src="' + esc(imgs[0]) + '" alt="' + esc(p.name) + '">'
            : '<span>[Ảnh]</span>';
        var picCls = 'eco-product__pic' + (imgs.length ? '' : ' eco-product__pic--placeholder');
        var badge = badgeHTML(p);
        var action = u.price != null
            ? '<a href="#" class="eco-add" data-add="' + esc(p.id) + '" data-unit="' + esc(u.id) + '">Thêm vào giỏ</a>'
            : '<span class="eco-add is-disabled">Chưa có giá</span>';
        return '<div class="' + colClass + '" data-cat="' + esc(p.cat) + '">' +
            '<div class="eco-product">' +
            '<div class="' + picCls + '"><a href="shop-details.html?id=' + esc(p.id) + '">' + pic + '</a>' + badge + '</div>' +
            '<h6><a href="shop-details.html?id=' + esc(p.id) + '">' + esc(p.name) + '</a></h6>' +
            '<p class="eco-product__unit">' + esc(u.label) + '</p>' +
            '<div class="eco-product__bottom">' + priceHTML(p, u) + action + '</div>' +
            '</div></div>';
    }

    /* ---------- Trang chủ: sản phẩm nổi bật ---------- */
    function renderFeatured() {
        var box = document.getElementById('eco-featured');
        if (!box) return;
        var filter = 'all';
        var buttons = document.querySelectorAll('.eco-filters button[data-filter]');
        function draw() {
            var list = PRODUCTS.filter(function (p) {
                return p.featured && (filter === 'all' || p.cat === filter);
            });
               // Chỉ hiển thị 8 sản phẩm khi chọn Tất cả

        if (filter === 'all') {
            list = list.slice(0, 8);
        }
            box.innerHTML = list.length
                ? list.map(function (p) { return cardHTML(p, 'col-lg-3 col-md-4 col-6'); }).join('')
                : '<p class="eco-empty">Chưa có sản phẩm trong nhóm này.</p>';
        }
        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                filter = b.getAttribute('data-filter');
                buttons.forEach(function (x) { x.classList.toggle('is-active', x === b); });
                draw();
            });
        });
        draw();
    }

    /* ---------- Trang cửa hàng ---------- */
    function renderShop() {
        var box = document.getElementById('eco-shop-grid');
        if (!box) return;
        var cats = document.getElementById('eco-cats');
        var sort = document.getElementById('eco-sort');
        var count = document.querySelector('.eco-shop__count');
        var title = document.getElementById('eco-shop-title');
        var current = query('cat');

        if (cats) {
            cats.innerHTML = '<li><a href="shop-grid.html" class="' + (current ? '' : 'is-active') + '">Tất cả</a></li>' +
                CATS.map(function (c) {
                    return '<li><a href="shop-grid.html?cat=' + c.key + '" class="' + (current === c.key ? 'is-active' : '') + '">' + esc(c.name) + '</a></li>';
                }).join('');
        }

        function draw() {
            var list = PRODUCTS.filter(function (p) { return !current || p.cat === current; });
            var mode = sort ? sort.value : 'new';
            if (mode === 'asc' || mode === 'desc') {
                list = list.slice().sort(function (a, b) {
                    var pa = salePrice(a, a.units[0]); pa = pa == null ? Infinity : pa;
                    var pb = salePrice(b, b.units[0]); pb = pb == null ? Infinity : pb;
                    return mode === 'asc' ? pa - pb : pb - pa;
                });
            }
            box.innerHTML = list.length
                ? list.map(function (p) { return cardHTML(p, 'col-lg-4 col-md-6 col-6'); }).join('')
                : '<p class="eco-empty">Chưa có sản phẩm trong danh mục này.</p>';
            if (count) count.textContent = list.length + ' sản phẩm';
            if (title) title.textContent = current ? catName(current) : 'Tất cả sản phẩm';
        }
        if (sort) sort.addEventListener('change', draw);
        draw();
    }

    /* ---------- Trang chi tiết sản phẩm ---------- */
    function renderDetail() {
        var box = document.getElementById('eco-detail');
        if (!box) return;
        var id = query('id');
        var p = byId(id) || PRODUCTS[0];
        var images = imagesOf(p);
        var unitIdx = 0;
        var qty = 1;

        var pics = images.length
            ? '<img id="eco-main" src="' + esc(images[0]) + '" alt="' + esc(p.name) + '">' +
              (images.length > 1
                ? '<div class="eco-thumbs">' + images.map(function (src, i) {
                    return '<button type="button" class="eco-thumb' + (i === 0 ? ' is-active' : '') + '" data-src="' + esc(src) + '"><img src="' + esc(src) + '" alt=""></button>';
                  }).join('') + '</div>'
                : '')
            : '<div class="eco-product__pic eco-product__pic--placeholder eco-detail__ph"><span>[Ảnh]</span></div>';

        var unitsHTML = p.units.map(function (u, i) {
            return '<label class="eco-unit' + (i === 0 ? ' is-active' : '') + '"><input type="radio" name="unit" value="' + esc(u.id) + '"' + (i === 0 ? ' checked' : '') + '> ' +
                esc(u.label) + ' <strong>' + fmt(salePrice(p, u)) + '</strong></label>';
        }).join('');

        box.innerHTML =
            '<div class="row">' +
            '<div class="col-lg-6 col-md-6"><div class="product__details__pic">' + pics + '</div></div>' +
            '<div class="col-lg-6 col-md-6"><div class="product__details__text">' +
            '<p class="eco-cat-label">' + esc(catName(p.cat)) + '</p>' +
            '<h3>' + esc(p.name) + '</h3>' +
            (p.tags && p.tags.length ? '<div class="eco-tags">' + p.tags.map(function (t) { return '<span class="eco-tag-green">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
            '<div class="product__details__price" id="eco-price"></div>' +
            '<p class="eco-short">' + esc(p.shortDesc || p.description) + '</p>' +
            '<div class="eco-unit-picker">' + unitsHTML + '</div>' +
            '<div class="product__details__quantity"><div class="quantity"><div class="pro-qty">' +
            '<button type="button" class="eco-qty" data-step="-1" aria-label="Giảm">-</button>' +
            '<input type="text" id="eco-qty" value="1" aria-label="Số lượng">' +
            '<button type="button" class="eco-qty" data-step="1" aria-label="Tăng">+</button>' +
            '</div></div></div>' +
            '<a href="#" class="primary-btn" id="eco-add-detail">Thêm vào giỏ</a>' +
            '<ul class="eco-facts">' +
            '<li><span>Nguồn gốc</span> ' + esc(p.origin) + '</li>' +
            '<li><span>Hạn sử dụng</span> ' + esc(p.expiry) + '</li>' +
            '<li><span>Bảo quản</span> ' + esc(p.storage) + '</li>' +
            '</ul>' +
            '</div></div>' +
            '<div class="col-lg-12"><div class="product__details__tab">' +
            '<ul class="nav nav-tabs" role="tablist">' +
            '<li class="nav-item"><a class="nav-link active" data-toggle="tab" href="#tabs-1" role="tab">Mô tả</a></li>' +
            '<li class="nav-item"><a class="nav-link" data-toggle="tab" href="#tabs-2" role="tab">Cách dùng & bảo quản</a></li>' +
            '<li class="nav-item"><a class="nav-link" data-toggle="tab" href="#tabs-3" role="tab">Đánh giá (0)</a></li>' +
            '</ul><div class="tab-content">' +
            '<div class="tab-pane active" id="tabs-1" role="tabpanel"><div class="product__details__tab__desc"><h6>Thông tin sản phẩm</h6><p>' + esc(p.description).replace(/\r?\n/g, '<br>') + '</p></div></div>' +
            '<div class="tab-pane" id="tabs-2" role="tabpanel"><div class="product__details__tab__desc"><h6>Cách dùng</h6><p>' + esc(p.usage) + '</p><h6>Bảo quản</h6><p>' + esc(p.storage) + '</p></div></div>' +
            '<div class="tab-pane" id="tabs-3" role="tabpanel"><div class="product__details__tab__desc"><h6>Đánh giá khách hàng</h6><p>Chưa có đánh giá nào.</p></div></div>' +
            '</div></div></div>' +
            '</div>';

        var title = document.getElementById('eco-crumb');
        if (title) title.textContent = p.name;
        document.title = p.name + ' | eccomart';

        function selectedUnit() {
            var checked = box.querySelector('input[name="unit"]:checked');
            return checked ? checked.value : p.units[0].id;
        }
        function refreshPrice() {
            var u = unitOf(p, selectedUnit());
            var el = document.getElementById('eco-price');
            el.innerHTML = priceHTML(p, u) + (u.price != null ? ' <span>/ ' + esc(u.label) + '</span>' : '');
            box.querySelectorAll('.eco-unit').forEach(function (l) {
                var inp = l.querySelector('input');
                l.classList.toggle('is-active', inp.checked);
            });
            var addBtn = document.getElementById('eco-add-detail');
            addBtn.classList.toggle('is-disabled', u.price == null);
            addBtn.textContent = u.price == null ? 'Chưa có giá' : 'Thêm vào giỏ';
        }
        box.addEventListener('click', function (e) {
            var t = e.target.closest ? e.target.closest('.eco-thumb') : null;
            if (!t || !box.contains(t)) return;
            var main = document.getElementById('eco-main');
            if (main) main.src = t.getAttribute('data-src');
            box.querySelectorAll('.eco-thumb').forEach(function (b) { b.classList.toggle('is-active', b === t); });
        });
        box.addEventListener('change', function (e) {
            if (e.target.name === 'unit') refreshPrice();
        });
        box.addEventListener('click', function (e) {
            var step = e.target.getAttribute && e.target.getAttribute('data-step');
            if (step) {
                var input = document.getElementById('eco-qty');
                qty = Math.max(1, (parseInt(input.value, 10) || 1) + parseInt(step, 10));
                input.value = qty;
                e.preventDefault();
            }
            if (e.target.id === 'eco-add-detail') {
                e.preventDefault();
                var input2 = document.getElementById('eco-qty');
                var q = Math.max(1, parseInt(input2.value, 10) || 1);
                addToCart(p.id, selectedUnit(), q);
            }
        });
        refreshPrice();

        /* Sản phẩm cùng danh mục */
        var rel = document.getElementById('eco-related');
        if (rel) {
            var same = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);
            rel.innerHTML = same.length
                ? same.map(function (x) { return cardHTML(x, 'col-lg-3 col-md-4 col-6'); }).join('')
                : '<p class="eco-empty">Chưa có sản phẩm khác trong danh mục này.</p>';
        }
    }

    /* ---------- Giỏ hàng ---------- */
    function renderCart() {
        var body = document.getElementById('eco-cart-body');
        if (!body) return;
        var lines = cartLines();
        if (!lines.length) {
            body.innerHTML = '<tr><td colspan="5" class="eco-empty">Giỏ hàng đang trống. <a href="shop-grid.html">Đi mua sắm</a></td></tr>';
        } else {
            body.innerHTML = lines.map(function (l) {
                var pic = l.image
                    ? '<img src="' + esc(l.image) + '" alt="' + esc(l.name) + '">'
                    : '<span class="eco-cart__ph">[Ảnh]</span>';
                if (l.stale) {
                    return '<tr class="eco-cart__stale">' +
                        '<td class="shoping__cart__item">' + pic + '<h5>' + esc(l.name) + '<br><small>' + esc(l.label) + ' (mã: ' + esc(l.id) + ')</small></h5></td>' +
                        '<td class="shoping__cart__price">—</td>' +
                        '<td class="shoping__cart__quantity"><span class="eco-cart__stale-note">Vui lòng xoá dòng này</span></td>' +
                        '<td class="shoping__cart__total">—</td>' +
                        '<td class="shoping__cart__item__close"><button type="button" class="eco-remove" data-line="' + esc(l.id) + '" data-unit="' + esc(l.unit) + '" aria-label="Xoá">×</button></td>' +
                        '</tr>';
                }
                return '<tr>' +
                    '<td class="shoping__cart__item">' + pic + '<h5>' + esc(l.name) + '<br><small>' + esc(l.label) + '</small></h5></td>' +
                    '<td class="shoping__cart__price">' + fmt(l.price) + '</td>' +
                    '<td class="shoping__cart__quantity"><div class="quantity"><div class="pro-qty">' +
                    '<button type="button" class="eco-qty" data-line="' + esc(l.id) + '" data-unit="' + esc(l.unit) + '" data-step="-1">-</button>' +
                    '<span class="eco-qty__val">' + l.qty + '</span>' +
                    '<button type="button" class="eco-qty" data-line="' + esc(l.id) + '" data-unit="' + esc(l.unit) + '" data-step="1">+</button>' +
                    '</div></div></td>' +
                    '<td class="shoping__cart__total">' + fmt(l.price * l.qty) + '</td>' +
                    '<td class="shoping__cart__item__close"><button type="button" class="eco-remove" data-line="' + esc(l.id) + '" data-unit="' + esc(l.unit) + '" aria-label="Xoá">×</button></td>' +
                    '</tr>';
            }).join('');
        }
        var sub = document.getElementById('eco-sub');
        var tot = document.getElementById('eco-total');
        if (sub) sub.textContent = fmt(cartTotal());
        if (tot) tot.textContent = fmt(cartTotal());
    }
    function bindCart() {
        var body = document.getElementById('eco-cart-body');
        if (!body) return;
        body.addEventListener('click', function (e) {
            var t = e.target;
            var pid = t.getAttribute('data-line');
            var unit = t.getAttribute('data-unit');
            if (!pid) return;
            if (t.classList.contains('eco-remove')) {
                setQty(pid, unit, 0);
            } else if (t.getAttribute('data-step')) {
                var line = readCart().filter(function (l) { return l.id === pid && l.unit === unit; })[0];
                if (line) setQty(pid, unit, line.qty + parseInt(t.getAttribute('data-step'), 10));
            }
            renderCart();
        });
        var coupon = document.getElementById('eco-coupon');
        if (coupon) coupon.addEventListener('submit', function (e) {
            e.preventDefault();
            var msg = document.getElementById('eco-coupon-msg');
            msg.textContent = 'Mã giảm giá chưa được hỗ trợ trong bản demo này.';
        });
        var upd = document.getElementById('eco-cart-update');
        if (upd) upd.addEventListener('click', renderCart);
        var go = document.getElementById('eco-to-checkout');
        if (go) go.addEventListener('click', function (e) {
            if (!cartLines().length) { e.preventDefault(); toast('Giỏ hàng đang trống.'); }
            else if (hasStaleLines()) { e.preventDefault(); toast('Vui lòng xoá các dòng "Sản phẩm không còn bán" trước khi thanh toán.'); }
        });
        renderCart();
    }

    /* ---------- Thanh toán ---------- */
    function renderCheckoutSummary() {
        var list = document.getElementById('eco-order-items');
        if (!list) return;
        var lines = cartLines();
        if (!lines.length) {
            list.innerHTML = '<li class="eco-empty">Giỏ hàng đang trống.</li>';
        } else {
            list.innerHTML = lines.map(function (l) {
                return '<li>' + esc(l.name) + ' (' + esc(l.label) + ') x' + l.qty + ' <span>' + fmt(l.price * l.qty) + '</span></li>';
            }).join('');
        }
        var t = cartTotal();
        document.getElementById('eco-sub').textContent = fmt(t);
        document.getElementById('eco-total').textContent = fmt(t);
    }
    function validField(input) {
        var v = input.value.trim();
        var ok = true;
        if (input.hasAttribute('required') && !v) ok = false;
        input.classList.toggle('is-invalid', !ok);
        return ok;
    }
    function bindCheckout() {
        var form = document.getElementById('eco-checkout-form');
        if (!form) return;
        renderCheckoutSummary();
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var err = document.getElementById('eco-error');
            var inputs = form.querySelectorAll('input[name]:not([type=radio])');
            var allOk = true;
            inputs.forEach(function (i) { if (!validField(i)) allOk = false; });
            if (!allOk) { err.textContent = 'Vui lòng kiểm tra lại các ô được đánh dấu đỏ.'; return; }
            var lines = cartLines();
            if (!lines.length) { err.textContent = 'Giỏ hàng đang trống, hãy chọn sản phẩm trước.'; return; }
            if (hasStaleLines()) { err.textContent = 'Giỏ hàng có sản phẩm không còn bán. Vui lòng xoá các dòng đó trước khi thanh toán.'; return; }
            err.textContent = '';

            var data = {};
            inputs.forEach(function (i) { data[i.name] = i.value.trim(); });
            var pay = form.querySelector('input[name="pay"]:checked');
            var order = {
                code: 'ECC' + Date.now().toString().slice(-8),
                date: new Date().toISOString(),
                customer: data,
                payment: pay ? pay.value : 'cod',
                items: lines,
                total: cartTotal()
            };
            try { window.localStorage.setItem(ORDER_KEY, JSON.stringify(order)); } catch (x) { /* bỏ qua */ }
            writeCart([]);
            updateHeader();

            document.getElementById('eco-checkout-body').style.display = 'none';
            var ok = document.getElementById('eco-success');
            document.getElementById('eco-order-code').textContent = order.code;
            document.getElementById('eco-order-total').textContent = fmt(order.total);
            ok.style.display = 'block';
            window.scrollTo(0, 0);
        });
    }

    /* ---------- Khởi chạy ---------- */
    /* Menu "Danh mục sản phẩm" ở trang chủ: lấy từ cùng danh sách danh mục */
    function renderHeroMenu() {
        var list = document.querySelector('.hero__categories ul');
        if (!list) return;
        list.innerHTML = CATS.map(function (c) {
            return '<li><a href="shop-grid.html?cat=' + esc(c.key) + '">' + esc(c.name) + '</a></li>';
        }).join('');
    }

    function init() {
        updateHeader();
        renderHeroMenu();
        renderFeatured();
        renderShop();
        renderDetail();
        bindCart();
        bindCheckout();

        document.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('[data-add]');
            if (a) {
                e.preventDefault();
                addToCart(a.getAttribute('data-add'), a.getAttribute('data-unit'), 1);
            }
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
