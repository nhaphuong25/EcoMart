/* Trang thêm sản phẩm (nội bộ) cho eccomart.
   - Sản phẩm mới được giữ trong danh sách chờ (localStorage, khoá 'eccomart_admin_pending').
   - Sửa sản phẩm có sẵn: chọn sản phẩm rồi bấm "Nạp để sửa" (hoặc "Sửa" trong danh sách chờ).
     Bản sửa được giữ trong danh sách chờ và thay thế sản phẩm cũ khi tải file.
   - Bấm "Tải js/products.js mới" để tải file đã gộp sản phẩm cũ + mới.
   - Trang không tự ghi được vào thư mục: bạn phải thay file js/products.js bằng file vừa tải. */
(function () {
    var PENDING_KEY = 'eccomart_admin_pending';
    var DEFAULT_TEXT = '[cập nhật]';

    var $ = function (id) { return document.getElementById(id); };
    var existing = window.ECCO_PRODUCTS || [];
    var cats = window.ECCO_CATEGORIES || [];

    var existingIds = {};
    var existingById = {};
    existing.forEach(function (p) { existingIds[p.id] = true; existingById[p.id] = p; });

    // Trạng thái đang sửa: id sản phẩm đang nạp vào form (null = đang thêm mới).
    var editingId = null;
    // Mã gốc của sản phẩm đang sửa (khác editingId nếu đã đổi mã trong danh sách chờ).
    var editingOrigin = null;
    var currentImages = [];

    // Bỏ các mục chờ đã có y hệt trong products.js (đã được lưu vào file rồi).
    // Mục chờ trùng id nhưng khác nội dung là bản sửa, sẽ thay thế sản phẩm cũ khi tải file.
    var pending = [];
    try { pending = JSON.parse(localStorage.getItem(PENDING_KEY)) || []; } catch (e) { pending = []; }
    pending = pending.filter(function (p) {
        return !existingIds[p.id] || JSON.stringify(p) !== JSON.stringify(existingById[p.id]);
    });
    savePending();

    // Danh sách sản phẩm sau khi áp dụng các bản sửa và sản phẩm mới đang chờ.
    // Mục chờ có _oldId = sản phẩm có sẵn đã đổi mã: sản phẩm có sẵn đó bị ẩn đi.
    function merged() {
        var byId = {};
        var hidden = {};
        pending.forEach(function (p) {
            byId[p.id] = p;
            if (p._oldId) hidden[p._oldId] = true;
        });
        var out = existing.filter(function (p) { return !hidden[p.id]; })
            .map(function (p) { return byId[p.id] || p; });
        pending.forEach(function (p) { if (!existingIds[p.id]) out.push(p); });
        return out;
    }

    function savePending() {
        localStorage.setItem(PENDING_KEY, JSON.stringify(pending));
    }

    function pendingIds() {
        var ids = {};
        pending.forEach(function (p) { ids[p.id] = true; });
        return ids;
    }

    function fmt(n) {
        return n === null || n === undefined ? '[cập nhật giá]' : Number(n).toLocaleString('vi-VN') + 'đ';
    }

    /* ---------- Form: danh mục và đơn vị ---------- */

    function fillCategories() {
        var sel = $('adm-cat');
        sel.innerHTML = '';
        var first = document.createElement('option');
        first.value = '';
        first.textContent = '-- Chọn danh mục --';
        sel.appendChild(first);
        cats.forEach(function (c) {
            var o = document.createElement('option');
            o.value = c.key;
            o.textContent = c.name;
            sel.appendChild(o);
        });
        // main.js đã biến select thành nice-select từ trước; cập nhật lại để hiện đủ danh mục.
        refreshCatSelect();
    }

    function refreshCatSelect() {
        if (window.jQuery && jQuery.fn.niceSelect) {
            try { jQuery('#adm-cat').niceSelect('update'); } catch (e) { /* bỏ qua */ }
        }
    }

    function addUnitRow(label, price) {
        var row = document.createElement('div');
        row.className = 'adm-unit';

        var l = document.createElement('input');
        l.className = 'adm-input';
        l.type = 'text';
        l.placeholder = 'Ví dụ: Gói 500g';
        l.setAttribute('data-role', 'label');
        l.value = label || '';

        var p = document.createElement('input');
        p.className = 'adm-input';
        p.type = 'number';
        p.min = '0';
        p.step = '1';
        p.placeholder = 'Giá (đồng), để trống nếu chưa có';
        p.setAttribute('data-role', 'price');
        p.value = price === null || price === undefined ? '' : price;

        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'adm-btn adm-btn--danger';
        rm.textContent = 'Xoá';
        rm.addEventListener('click', function () {
            if ($('adm-units').children.length > 1) row.remove();
        });

        row.appendChild(l);
        row.appendChild(p);
        row.appendChild(rm);
        $('adm-units').appendChild(row);
    }

    var MAX_IMAGES = 5;
    var chosenFiles = [];

    function safeName(name) {
        return name.trim().replace(/\s+/g, '-');
    }

    function renderPreviews() {
        var box = $('adm-img-preview');
        box.innerHTML = '';
        if (!chosenFiles.length && currentImages.length) {
            // Đang sửa mà chưa chọn ảnh mới: giữ ảnh hiện có.
            currentImages.forEach(function (path, i) {
                var item = document.createElement('div');
                item.className = 'adm-preview' + (i === 0 ? ' is-main' : '');
                var img = document.createElement('img');
                img.src = path;
                img.alt = path;
                var cap = document.createElement('span');
                cap.textContent = (i === 0 ? 'Ảnh chính (hiện có): ' : 'Ảnh hiện có: ') + path;
                item.appendChild(img);
                item.appendChild(cap);
                box.appendChild(item);
            });
            return;
        }
        chosenFiles.forEach(function (f, i) {
            var item = document.createElement('div');
            item.className = 'adm-preview' + (i === 0 ? ' is-main' : '');
            var img = document.createElement('img');
            img.src = URL.createObjectURL(f);
            img.alt = f.name;
            var cap = document.createElement('span');
            cap.textContent = (i === 0 ? 'Ảnh chính: ' : '') + 'img/products/' + safeName(f.name);
            var rm = document.createElement('button');
            rm.type = 'button';
            rm.className = 'adm-btn adm-btn--danger';
            rm.textContent = 'Bỏ';
            rm.addEventListener('click', function () {
                chosenFiles.splice(i, 1);
                renderPreviews();
            });
            item.appendChild(img);
            item.appendChild(cap);
            item.appendChild(rm);
            box.appendChild(item);
        });
    }

    $('adm-images').addEventListener('change', function () {
        var files = Array.prototype.slice.call(this.files || []);
        if (files.length > MAX_IMAGES) {
            showErrors(['Chỉ được chọn tối đa ' + MAX_IMAGES + ' ảnh. Hệ thống lấy ' + MAX_IMAGES + ' ảnh đầu tiên.']);
        } else {
            hideErrors();
        }
        chosenFiles = files.slice(0, MAX_IMAGES);
        renderPreviews();
    });

    function resetForm() {
        $('adm-form').reset();
        refreshCatSelect();
        chosenFiles = [];
        currentImages = [];
        renderPreviews();
        $('adm-units').innerHTML = '';
        addUnitRow('', null);
        hideErrors();
    }

    function setEditMode(on) {
        $('adm-form-title').textContent = on ? 'Sửa sản phẩm: ' + editingId : 'Thông tin sản phẩm';
        $('adm-submit').textContent = on ? 'Lưu thay đổi' : 'Thêm vào danh sách chờ';
        $('adm-cancel-edit').style.display = on ? '' : 'none';
        $('adm-edit-status').style.display = on ? '' : 'none';
        $('adm-edit-status').textContent = on ? 'Đang sửa "' + editingId + '". Có thể đổi mã sản phẩm ở ô Mã sản phẩm.' : '';
    }

    function exitEdit() {
        editingId = null;
        editingOrigin = null;
        currentImages = [];
        setEditMode(false);
    }

    // Đổ dữ liệu một sản phẩm vào form để sửa.
    function loadForEdit(id) {
        var p = merged().filter(function (x) { return x.id === id; })[0];
        if (!p) return;
        resetForm();
        editingId = id;
        editingOrigin = p._oldId || (existingIds[id] ? id : null);
        currentImages =(p.images && p.images.length) ? p.images.slice() : (p.image ? [p.image] : []);
        $('adm-id').value = p.id;
        $('adm-name').value = p.name;
        $('adm-cat').value = p.cat;
        refreshCatSelect();
        $('adm-tags').value = (p.tags || []).join(', ');
        $('adm-discount').value = p.discount ? p.discount : '';
        $('adm-featured').checked = !!p.featured;
        $('adm-units').innerHTML = '';
        (p.units || []).forEach(function (u) { addUnitRow(u.label, u.price); });
        if (!p.units || !p.units.length) addUnitRow('', null);
        $('adm-origin').value = p.origin === DEFAULT_TEXT ? '' : (p.origin || '');
        $('adm-expiry').value = p.expiry === DEFAULT_TEXT ? '' : (p.expiry || '');
        $('adm-storage').value = p.storage === DEFAULT_TEXT ? '' : (p.storage || '');
        $('adm-short').value = p.shortDesc || '';
        $('adm-description').value = p.description || '';
        $('adm-usage').value = p.usage || '';
        renderPreviews();
        setEditMode(true);
        showEditForm();
        setMsg('');
        hideErrors();
        $('adm-edit-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /* ---------- Đọc và kiểm tra dữ liệu ---------- */

    function readProduct() {
        var errors = [];
        var ids = pendingIds();

        var id = $('adm-id').value.trim();
        if (!id) errors.push('Mã sản phẩm (id) không được để trống.');
        else if (!/^[a-z0-9-]+$/.test(id)) errors.push('Mã sản phẩm chỉ gồm chữ thường không dấu, số và dấu gạch ngang.');
        else if (id !== editingId && id !== editingOrigin && (existingIds[id] || ids[id])) errors.push('Mã "' + id + '" đã tồn tại. Hãy chọn mã khác.');

        var name = $('adm-name').value.trim();
        if (!name) errors.push('Tên sản phẩm không được để trống.');

        var cat = $('adm-cat').value;
        if (!cat) errors.push('Hãy chọn danh mục.');

        var units = [];
        var rows = $('adm-units').children;
        for (var i = 0; i < rows.length; i++) {
            var label = rows[i].querySelector('[data-role="label"]').value.trim();
            var priceRaw = rows[i].querySelector('[data-role="price"]').value.trim();
            if (!label) {
                errors.push('Đơn vị số ' + (i + 1) + ' chưa có tên (ví dụ: Gói 500g).');
                continue;
            }
            var price = null;
            if (priceRaw !== '') {
                price = Number(priceRaw);
                if (!isFinite(price) || price < 0 || Math.floor(price) !== price) {
                    errors.push('Giá của "' + label + '" phải là số nguyên không âm (hoặc để trống).');
                    price = null;
                }
            }
            units.push({ id: 'u' + (units.length + 1), label: label, price: price });
        }
        if (units.length === 0) errors.push('Cần ít nhất một đơn vị bán có tên.');

        var discountRaw = $('adm-discount').value.trim();
        var discount = 0;
        if (discountRaw !== '') {
            discount = Number(discountRaw);
            if (!isFinite(discount) || discount < 0 || discount > 99 || Math.floor(discount) !== discount) {
                errors.push('Giảm giá phải là số nguyên từ 0 đến 99.');
                discount = 0;
            }
        }

        // Có chọn ảnh mới thì thay toàn bộ ảnh; không chọn thì giữ ảnh hiện có khi sửa.
        var images = chosenFiles.length
            ? chosenFiles.map(function (f) { return 'img/products/' + safeName(f.name); })
            : currentImages.slice();
        var image = images.length ? images[0] : null;
        var tags = $('adm-tags').value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
        var text = function (elId) { return $(elId).value.trim() || DEFAULT_TEXT; };

        var product = {
            id: id,
            name: name,
            cat: cat,
            image: image,
            images: images,
            tags: tags,
            featured: $('adm-featured').checked,
            discount: discount,
            units: units,
            origin: text('adm-origin'),
            expiry: text('adm-expiry'),
            storage: text('adm-storage'),
            shortDesc: $('adm-short').value.trim(),
            description: $('adm-description').value.trim(),
            usage: $('adm-usage').value.trim()
        };
        return { product: product, errors: errors };
    }

    function showErrors(list) {
        var ul = $('adm-error-list');
        ul.innerHTML = '';
        list.forEach(function (msg) {
            var li = document.createElement('li');
            li.textContent = msg;
            ul.appendChild(li);
        });
        $('adm-errors').classList.add('is-visible');
    }

    function hideErrors() {
        $('adm-errors').classList.remove('is-visible');
        $('adm-error-list').innerHTML = '';
    }

    function setMsg(text, saved) {
        var el = $('adm-msg');
        el.textContent = text;
        el.classList.toggle('is-saved', !!(saved && text));
        if (saved && text) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /* ---------- Danh sách chờ ---------- */

    function renderPending() {
        var ul = $('adm-pending');
        ul.innerHTML = '';
        pending.forEach(function (p, idx) {
            var li = document.createElement('li');

            var info = document.createElement('div');
            var strong = document.createElement('strong');
            strong.textContent = p.name;
            var small = document.createElement('small');
            var catName = (cats.filter(function (c) { return c.key === p.cat; })[0] || {}).name || p.cat;
            small.textContent = ' · ' + p.id + ' · ' + catName + (p.discount ? ' · giảm ' + p.discount + '%' : '') + ' · ' +
                p.units.map(function (u) { return u.label + ' ' + fmt(u.price); }).join(', ');
            info.appendChild(strong);
            info.appendChild(small);

            if (p._oldId) {
                var renameTag = document.createElement('em');
                renameTag.textContent = ' · đổi mã từ ' + p._oldId;
                small.appendChild(renameTag);
            } else if (existingIds[p.id]) {
                var tag = document.createElement('em');
                tag.textContent = ' · sửa sản phẩm có sẵn';
                small.appendChild(tag);
            }

            var edit = document.createElement('button');
            edit.type = 'button';
            edit.className = 'adm-btn adm-btn--ghost';
            edit.textContent = 'Sửa';
            edit.addEventListener('click', function () { loadForEdit(p.id); });

            var rm = document.createElement('button');
            rm.type = 'button';
            rm.className = 'adm-btn adm-btn--danger';
            rm.textContent = 'Bỏ';
            rm.addEventListener('click', function () {
                if (editingId === p.id) { exitEdit(); resetForm(); }
                pending.splice(idx, 1);
                savePending();
                renderAll();
            });

            var actions = document.createElement('div');
            actions.className = 'adm-actions';
            actions.style.marginTop = '0';
            actions.appendChild(edit);
            actions.appendChild(rm);

            li.appendChild(info);
            li.appendChild(actions);
            ul.appendChild(li);
        });

        $('adm-empty').style.display = pending.length ? 'none' : 'block';
        $('adm-pending-count').textContent = pending.length;
        $('adm-count').textContent = existing.length;
    }

    /* ---------- Tab Sửa sản phẩm: danh sách sản phẩm có sẵn ---------- */

    function renderEditList() {
        var ul = $('adm-edit-list');
        var q = $('adm-edit-search').value.trim().toLowerCase();
        var pendingMap = {};
        pending.forEach(function (p) { pendingMap[p.id] = true; });
        ul.innerHTML = '';
        var shown = 0;
        merged().forEach(function (p) {
            if (q && p.name.toLowerCase().indexOf(q) === -1 && p.id.indexOf(q) === -1) return;
            shown++;
            var li = document.createElement('li');

            var info = document.createElement('div');
            var strong = document.createElement('strong');
            strong.textContent = p.name;
            var small = document.createElement('small');
            var catName = (cats.filter(function (c) { return c.key === p.cat; })[0] || {}).name || p.cat;
            small.textContent = ' · ' + p.id + ' · ' + catName + (p.discount ? ' · giảm ' + p.discount + '%' : '') + ' · ' +
                (p.units || []).map(function (u) { return u.label + ' ' + fmt(u.price); }).join(', ');
            info.appendChild(strong);
            info.appendChild(small);
            if (p._oldId) {
                var renamedTag = document.createElement('em');
                renamedTag.textContent = ' · đổi mã từ ' + p._oldId + ', chưa tải file';
                small.appendChild(renamedTag);
            } else if (!existingIds[p.id]) {
                var newTag = document.createElement('em');
                newTag.textContent = ' · mới, chưa lưu';
                small.appendChild(newTag);
            } else if (pendingMap[p.id]) {
                var editTag = document.createElement('em');
                editTag.textContent = ' · đã sửa, chưa tải file';
                small.appendChild(editTag);
            }

            var edit = document.createElement('button');
            edit.type = 'button';
            edit.className = 'adm-btn adm-btn--main';
            edit.textContent = 'Sửa';
            edit.addEventListener('click', function () { loadForEdit(p.id); });

            li.appendChild(info);
            li.appendChild(edit);
            ul.appendChild(li);
        });
        if (!shown) {
            var none = document.createElement('li');
            none.textContent = 'Không có sản phẩm nào khớp.';
            ul.appendChild(none);
        }
    }

    function renderAll() {
        renderPending();
        renderEditList();
    }

    /* ---------- Chuyển tab và vị trí form ---------- */

    function moveForm(host) {
        var form = $('adm-form');
        if (form.parentNode !== host) host.appendChild(form);
    }

    function showTab(name) {
        var isAdd = name === 'add';
        $('adm-panel-add').style.display = isAdd ? '' : 'none';
        $('adm-panel-edit').style.display = isAdd ? 'none' : '';
        $('adm-tab-add').classList.toggle('is-active', isAdd);
        $('adm-tab-edit').classList.toggle('is-active', !isAdd);
        if (isAdd) {
            exitEdit();
            resetForm();
            moveForm($('adm-host-add'));
            setMsg('');
        } else {
            showEditList();
        }
    }

    function showEditList() {
        exitEdit();
        resetForm();
        moveForm($('adm-host-edit'));
        $('adm-edit-wrap').style.display = 'none';
        $('adm-edit-list-box').style.display = '';
        renderEditList();
    }

    function showEditForm() {
        $('adm-panel-add').style.display = 'none';
        $('adm-panel-edit').style.display = '';
        $('adm-tab-add').classList.remove('is-active');
        $('adm-tab-edit').classList.add('is-active');
        $('adm-edit-list-box').style.display = 'none';
        $('adm-edit-wrap').style.display = '';
        moveForm($('adm-host-edit'));
    }

    /* ---------- Xuất file products.js ---------- */

    function buildFile() {
        var all = merged().map(function (p) {
            var c = {};
            Object.keys(p).forEach(function (k) { if (k !== '_oldId') c[k] = p[k]; });
            return c;
        });
        return '/* Dữ liệu sản phẩm eccomart: NGUỒN DUY NHẤT cho trang chủ, cửa hàng và chi tiết sản phẩm.\n' +
            '   File này được tạo từ trang admin-products.html. Đơn vị giá là đồng; null = chưa có giá. */\n\n' +
            'window.ECCO_CATEGORIES = ' + JSON.stringify(cats, null, 4) + ';\n\n' +
            'window.ECCO_PRODUCTS = ' + JSON.stringify(all, null, 4) + ';\n';
    }

    function download() {
        if (!pending.length) {
            setMsg('Danh sách chờ đang trống. Hãy thêm sản phẩm trước.');
            return;
        }
        var blob = new Blob([buildFile()], { type: 'text/javascript;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'products.js';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        setMsg('Đã tải products.js. Hãy thay file js/products.js cũ bằng file này, rồi tải lại trang.');
    }

    /* ---------- Sự kiện ---------- */

    $('adm-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var result = readProduct();
        if (result.errors.length) {
            showErrors(result.errors);
            setMsg('');
            return;
        }
        hideErrors();
        var wasEditing = editingId;
        var prod = result.product;
        var idx = -1;
        var origin = null;
        if (wasEditing) {
            // Đang sửa: tìm mục chờ cũ (nếu có) và xác định sản phẩm có sẵn mà nó thay thế.
            pending.forEach(function (p, i) { if (p.id === wasEditing) idx = i; });
            var old = idx >= 0 ? pending[idx] : null;
            if (old) origin = old._oldId || (existingIds[old.id] ? old.id : null);
            else origin = existingIds[wasEditing] ? wasEditing : null;
            if (origin && origin !== prod.id) prod._oldId = origin;
        } else {
            pending.forEach(function (p, i) { if (p.id === prod.id) idx = i; });
        }
        if (idx >= 0) pending[idx] = prod;
        else pending.push(prod);
        savePending();
        var renamed = wasEditing && wasEditing !== prod.id;
        setMsg(wasEditing
            ? '✔ Đã lưu thay đổi cho "' + prod.name + '"' + (renamed ? ' (mã đổi từ "' + wasEditing + '" sang "' + prod.id + '")' : '') +
              '. Bấm "Tải js/products.js mới" để cập nhật file.'
            : '✔ Đã thêm "' + prod.name + '" vào danh sách chờ.', true);
        if (wasEditing) {
            showEditList();
        } else {
            exitEdit();
            resetForm();
        }
        renderAll();
    });

    $('adm-add-unit').addEventListener('click', function () { addUnitRow('', null); });
    $('adm-reset').addEventListener('click', function () { exitEdit(); resetForm(); setMsg(''); });
    $('adm-cancel-edit').addEventListener('click', function () { showEditList(); setMsg(''); });
    $('adm-tab-add').addEventListener('click', function () { showTab('add'); });
    $('adm-tab-edit').addEventListener('click', function () { showTab('edit'); });
    $('adm-edit-back').addEventListener('click', function () { showEditList(); setMsg(''); });
    $('adm-edit-search').addEventListener('input', renderEditList);
    $('adm-download').addEventListener('click', download);
    $('adm-clear').addEventListener('click', function () {
        if (!pending.length) return;
        if (!window.confirm('Xoá toàn bộ ' + pending.length + ' sản phẩm đang chờ?')) return;
        pending = [];
        savePending();
        if (editingId) showEditList();
        setMsg('Đã xoá danh sách chờ.');
        renderAll();
    });

    /* ---------- Đăng nhập (chỉ là lớp chặn trên trình duyệt) ----------
       Tài khoản nằm trong file JS nên ai xem được mã nguồn sẽ thấy. Đây chỉ là bản demo. */
    var ADMIN_USER = 'admin';
    var ADMIN_PASS = '12345';
    var AUTH_KEY = 'eccomart_admin_auth';

    function showApp(on) {
        $('adm-login-section').style.display = on ? 'none' : '';
        $('adm-app').style.display = on ? '' : 'none';
    }

    $('adm-login-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var user = $('adm-login-user').value.trim();
        var pass = $('adm-login-pass').value;
        if (user === ADMIN_USER && pass === ADMIN_PASS) {
            sessionStorage.setItem(AUTH_KEY, '1');
            $('adm-login-error').classList.remove('is-visible');
            $('adm-login-pass').value = '';
            showApp(true);
        } else {
            $('adm-login-error').classList.add('is-visible');
        }
    });

    $('adm-logout').addEventListener('click', function () {
        sessionStorage.removeItem(AUTH_KEY);
        showApp(false);
    });

    showApp(sessionStorage.getItem(AUTH_KEY) === '1');

    fillCategories();
    resetForm();
    renderAll();
})();
