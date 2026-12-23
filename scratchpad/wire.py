import glob, re
ROOT = "/Users/thanhmai/eccomart/"
def rd(n): return open(ROOT+n, encoding="utf-8").read()
def wr(n, s): open(ROOT+n, "w", encoding="utf-8").write(s)
def between(s, a, b, new, keep_markers=True):
    i = s.index(a); j = s.index(b, i)
    if keep_markers:
        return s[:i] + a + "\n" + new + "\n    " + s[j:]
    return s[:i] + new + s[j+len(b):]

HEADER_SUB = [
 ('<li><a href="#"><i class="fa fa-shopping-bag"></i> <span>0</span></a></li>',
  '<li><a href="./shoping-cart.html"><i class="fa fa-shopping-bag"></i> <span data-cart-count>0</span></a></li>'),
 ('<a href="#" class="eco-cart"><i class="fa fa-shopping-bag"></i> Giỏ hàng (0)</a>',
  '<a href="./shoping-cart.html" class="eco-cart"><i class="fa fa-shopping-bag"></i> Giỏ hàng (<span data-cart-count>0</span>)</a>'),
 ('<div class="header__cart__price">Tạm tính: <span>0đ</span></div>',
  '<div class="header__cart__price">Tạm tính: <span data-cart-total>0đ</span></div>'),
]
SCRIPTS = '    <script src="js/products.js"></script>\n    <script src="js/shop.js"></script>\n'

pages = [f.split("/")[-1] for f in glob.glob(ROOT+"*.html")]
pages = [p for p in pages if p != "main.html"]

for n in pages:
    s = rd(n)
    for a, b in HEADER_SUB:
        s = s.replace(a, b)
    s = re.sub(r'<script>\s*// Lọc sản phẩm nổi bật.*?</script>\s*', '', s, flags=re.S)
    s = re.sub(r'<script>\s*// Bộ ảnh sản phẩm.*?</script>\s*', '', s, flags=re.S)
    if 'js/shop.js' not in s:
        s = s.replace('</body>', SCRIPTS + '</body>')
    wr(n, s)
    print("header+scripts", n)

# ---------- INDEX: featured block ----------
s = rd("index.html")
FEATURED = '''    <!-- Featured Products Begin -->
    <section class="featured eco-seasonal spad">
        <div class="container">
            <div class="eco-section-head eco-section-head--stack">
                <span class="eco-eyebrow">CHẤT LƯỢNG TỪ THIÊN NHIÊN</span>
                <h2>Sản phẩm nổi bật</h2>
            </div>
            <div class="eco-filters" role="tablist">
                <button type="button" class="is-active" data-filter="all">Tất cả</button>
                <button type="button" data-filter="trai-cay">Trái cây</button>
                <button type="button" data-filter="thit-hai-san">Thịt, cá, hải sản</button>
            </div>
            <div class="row" id="eco-featured"></div>
        </div>
    </section>
    <!-- Featured Products End -->'''
i = s.index("    <!-- Featured Products Begin -->"); j = s.index("<!-- Featured Products End -->") + len("<!-- Featured Products End -->")
s = s[:i] + FEATURED + s[j:]
# category cards -> shop links, 'Trái cây nhập khẩu' -> 'Trái cây'
cat_map = {"Rau củ tươi":"rau-cu","Trái cây nhập khẩu":"trai-cay","Thịt và hải sản":"thit-hai-san",
           "Trứng và sữa":"trung-sua","Thức uống dinh dưỡng":"do-uong","Thực phẩm hữu cơ":"huu-co",
           "Ngũ cốc và hạt":"ngu-coc","Thực phẩm chế biến":"che-bien"}
for name, key in cat_map.items():
    s = re.sub(r'<a href="#" class="eco-cat (eco-cat--\w+)">(\s*<span class="eco-cat__art"><img src="[^"]+" alt="%s">.*?</span>\s*<h5>)%s</h5>' % (re.escape(name), re.escape(name)),
               lambda m, key=key, name=name: '<a href="./shop-grid.html?cat=%s" class="eco-cat %s">%s%s</h5>' % (key, m.group(1), m.group(2), "Trái cây" if key=="trai-cay" else name), s, flags=re.S)
s = s.replace('alt="Trái cây nhập khẩu"', 'alt="Trái cây"')
wr("index.html", s)
print("index done")

# ---------- SHOP GRID: product section ----------
s = rd("shop-grid.html")
sec = '''    <!-- Product Section Begin -->
    <section class="product eco-shop spad">
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-5">
                    <div class="sidebar">
                        <div class="sidebar__item">
                            <h4>Danh mục</h4>
                            <ul id="eco-cats"></ul>
                        </div>
                        <div class="sidebar__item">
                            <h4>Khoảng giá</h4>
                            <div class="price-range-wrap">
                                <div class="price-range ui-slider ui-corner-all ui-slider-horizontal ui-widget ui-widget-content"
                                    data-min="10" data-max="540">
                                    <div class="ui-slider-range ui-corner-all ui-widget-header"></div>
                                    <span tabindex="0" class="ui-slider-handle ui-corner-all ui-state-default"></span>
                                </div>
                                <div class="range-slider">
                                    <div class="price-input">
                                        <input type="text" id="minamount">
                                        <input type="text" id="maxamount">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="sidebar__item">
                            <h4>Chứng nhận</h4>
                            <label class="eco-check"><input type="checkbox"> Organic</label>
                            <label class="eco-check"><input type="checkbox"> VietGAP</label>
                            <label class="eco-check"><input type="checkbox"> Không nhựa</label>
                            <label class="eco-check"><input type="checkbox"> Nông trại địa phương</label>
                        </div>
                        <div class="sidebar__item">
                            <h4>Nguồn gốc</h4>
                            <label class="eco-check"><input type="checkbox"> Nông trại Việt Nam</label>
                            <label class="eco-check"><input type="checkbox"> Nhập khẩu</label>
                        </div>
                    </div>
                </div>
                <div class="col-lg-9 col-md-7">
                    <div class="eco-shop__bar">
                        <div class="eco-section-head eco-section-head--stack">
                            <h2 id="eco-shop-title">Tất cả sản phẩm</h2>
                            <span class="eco-shop__count"></span>
                        </div>
                        <div class="eco-shop__sort">
                            <span>Sắp xếp</span>
                            <select id="eco-sort">
                                <option value="new">Mới nhất</option>
                                <option value="asc">Giá tăng dần</option>
                                <option value="desc">Giá giảm dần</option>
                            </select>
                        </div>
                    </div>
                    <div class="row" id="eco-shop-grid"></div>
                </div>
            </div>
        </div>
    </section>
    <!-- Product Section End -->'''
s = between(s, "    <!-- Product Section Begin -->", "<!-- Product Section End -->", sec.split("\n",1)[1].rsplit("\n",1)[0] if False else sec.replace("    <!-- Product Section Begin -->\n","",1).replace("\n    <!-- Product Section End -->",""), keep_markers=False)
wr("shop-grid.html", s)
print("shop-grid done")

# ---------- SHOP DETAILS ----------
s = rd("shop-details.html")
s = s.replace('<span>Trứng gà ta thả vườn</span>', '<span id="eco-crumb">Trứng gà ta thả vườn</span>')
det = '''    <section class="product-details spad">
        <div class="container" id="eco-detail"></div>
    </section>'''
i = s.index("    <!-- Product Details Section Begin -->"); j = s.index("<!-- Product Details Section End -->") + len("<!-- Product Details Section End -->")
s = s[:i] + "    <!-- Product Details Section Begin -->\n" + det + "\n    <!-- Product Details Section End -->" + s[j:]
rel = '''    <section class="related-product eco-related">
        <div class="container">
            <div class="eco-section-head">
                <h2>Sản phẩm cùng danh mục</h2>
                <a href="./shop-grid.html">Xem tất cả <i class="fa fa-arrow-right"></i></a>
            </div>
            <div class="row" id="eco-related"></div>
        </div>
    </section>'''
i = s.index("    <!-- Related Product Section Begin -->"); j = s.index("<!-- Related Product Section End -->") + len("<!-- Related Product Section End -->")
s = s[:i] + "    <!-- Related Product Section Begin -->\n" + rel + "\n    <!-- Related Product Section End -->" + s[j:]
wr("shop-details.html", s)
print("shop-details done")

# ---------- CART ----------
s = rd("shoping-cart.html")
cart = '''    <!-- Shoping Cart Section Begin -->
    <section class="shoping-cart spad">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="shoping__cart__table">
                        <table>
                            <thead>
                                <tr>
                                    <th class="shoping__product">Sản phẩm</th>
                                    <th>Đơn giá</th>
                                    <th>Số lượng</th>
                                    <th>Thành tiền</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody id="eco-cart-body"></tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-12">
                    <div class="shoping__cart__btns">
                        <a href="./shop-grid.html" class="primary-btn cart-btn">TIẾP TỤC MUA SẮM</a>
                        <button type="button" id="eco-cart-update" class="primary-btn cart-btn cart-btn-right">Cập nhật giỏ hàng</button>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="shoping__continue">
                        <div class="shoping__discount">
                            <h5>Mã giảm giá</h5>
                            <form id="eco-coupon" action="#">
                                <input type="text" placeholder="Nhập mã giảm giá">
                                <button type="submit" class="site-btn">ÁP DỤNG</button>
                            </form>
                            <p id="eco-coupon-msg" class="eco-note"></p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="shoping__checkout">
                        <h5>Tổng giỏ hàng</h5>
                        <ul>
                            <li>Tạm tính <span id="eco-sub">0đ</span></li>
                            <li>Tổng cộng <span id="eco-total">0đ</span></li>
                        </ul>
                        <a href="./checkout.html" class="primary-btn" id="eco-to-checkout">TIẾN HÀNH THANH TOÁN</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Shoping Cart Section End -->'''
i = s.index("    <!-- Shoping Cart Section Begin -->"); j = s.index("<!-- Shoping Cart Section End -->") + len("<!-- Shoping Cart Section End -->")
s = s[:i] + cart + s[j:]
wr("shoping-cart.html", s)
print("cart done")

# ---------- CHECKOUT ----------
s = rd("checkout.html")
chk = '''    <!-- Checkout Section Begin -->
    <section class="checkout spad">
        <div class="container">
            <div id="eco-checkout-body">
                <div class="checkout__form">
                    <h4>Thông tin giao hàng</h4>
                    <form action="#" id="eco-checkout-form" novalidate>
                        <div class="row">
                            <div class="col-lg-8 col-md-6">
                                <div class="row">
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Họ<span>*</span></p><input type="text" name="ho" required></div>
                                    </div>
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Tên<span>*</span></p><input type="text" name="ten" required></div>
                                    </div>
                                </div>
                                <div class="checkout__input"><p>Địa chỉ<span>*</span></p><input type="text" name="diachi" placeholder="Số nhà, tên đường" required></div>
                                <div class="row">
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Phường/Xã</p><input type="text" name="phuong" placeholder="Không bắt buộc"></div>
                                    </div>
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Quận/Huyện<span>*</span></p><input type="text" name="quan" required></div>
                                    </div>
                                </div>
                                <div class="checkout__input"><p>Tỉnh/Thành phố<span>*</span></p><input type="text" name="tinh" required></div>
                                <div class="row">
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Số điện thoại<span>*</span></p><input type="tel" name="sdt" placeholder="09xxxxxxxx" required></div>
                                    </div>
                                    <div class="col-lg-6">
                                        <div class="checkout__input"><p>Email<span>*</span></p><input type="email" name="email" required></div>
                                    </div>
                                </div>
                                <div class="checkout__input"><p>Ghi chú đơn hàng</p><input type="text" name="ghichu" placeholder="Ghi chú về đơn hàng, ví dụ: lưu ý khi giao hàng."></div>
                            </div>
                            <div class="col-lg-4 col-md-6">
                                <div class="checkout__order">
                                    <h4>Đơn hàng của bạn</h4>
                                    <div class="checkout__order__products">Sản phẩm <span>Thành tiền</span></div>
                                    <ul id="eco-order-items"></ul>
                                    <div class="checkout__order__subtotal">Tạm tính <span id="eco-sub">0đ</span></div>
                                    <div class="checkout__order__total">Tổng cộng <span id="eco-total">0đ</span></div>
                                    <p class="eco-pay-title">Hình thức thanh toán</p>
                                    <div class="checkout__input__checkbox">
                                        <label for="pay-cod">Thanh toán khi nhận hàng (COD)
                                            <input type="radio" name="pay" id="pay-cod" value="cod" checked>
                                            <span class="checkmark"></span>
                                        </label>
                                    </div>
                                    <div class="checkout__input__checkbox">
                                        <label for="pay-bank">Chuyển khoản ngân hàng
                                            <input type="radio" name="pay" id="pay-bank" value="bank">
                                            <span class="checkmark"></span>
                                        </label>
                                    </div>
                                    <p id="eco-error" class="eco-error" role="alert"></p>
                                    <button type="submit" class="site-btn" form="eco-checkout-form">THANH TOÁN</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
            <div id="eco-success" class="eco-success" style="display:none">
                <h4>Thanh toán thành công</h4>
                <p>Mã đơn hàng: <strong id="eco-order-code"></strong></p>
                <p>Tổng tiền: <strong id="eco-order-total"></strong></p>
                <p>Cảm ơn bạn đã mua sắm tại eccomart. Đây là bản demo: đơn hàng được ghi nhận trên trình duyệt này, chưa thu tiền thật.</p>
                <a href="./index.html" class="primary-btn">Về trang chủ</a>
                <a href="./shop-grid.html" class="primary-btn">Tiếp tục mua sắm</a>
            </div>
        </div>
    </section>
    <!-- Checkout Section End -->'''
i = s.index("    <!-- Checkout Section Begin -->"); j = s.index("<!-- Checkout Section End -->") + len("<!-- Checkout Section End -->")
s = s[:i] + chk + s[j:]
wr("checkout.html", s)
print("checkout done")
