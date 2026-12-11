import re
ROOT = "/Users/thanhmai/eccomart/"
MISS = []

def load(n):
    return open(ROOT + n, encoding="utf-8").read()

def save(n, s):
    open(ROOT + n, "w", encoding="utf-8").write(s)

def rep(s, fname, old, new, count=None):
    n = s.count(old)
    if n == 0:
        MISS.append((fname, old[:60]))
        return s
    return s.replace(old, new)

def rx(s, fname, pattern, new, flags=re.S):
    found = re.findall(pattern, s, flags)
    if not found:
        MISS.append((fname, pattern[:60]))
    return re.sub(pattern, new, s, flags=flags)

def seq(s, fname, old, news):
    parts = s.split(old)
    if len(parts) - 1 != len(news):
        MISS.append((fname, f"seq {old[:40]} expected {len(news)} got {len(parts)-1}"))
        return s
    out = parts[0]
    for i, p in enumerate(parts[1:]):
        out += news[i] + p
    return out

FONT_OLD = "family=Cairo:wght@200;300;400;600;900"
FONT_NEW = "family=Nunito:wght@400;600;700;800;900"
SIDEBAR = {
    "<h4>Categories</h4>": "<h4>Danh mục bài viết</h4>",
    "<li><a href=\"#\">All</a></li>": "<li><a href=\"#\">Tất cả</a></li>",
    "<li><a href=\"#\">Beauty (20)</a></li>": "<li><a href=\"#\">Mẹo bếp (20)</a></li>",
    "<li><a href=\"#\">Food (5)</a></li>": "<li><a href=\"#\">Dinh dưỡng (5)</a></li>",
    "<li><a href=\"#\">Life Style (9)</a></li>": "<li><a href=\"#\">Sống xanh (9)</a></li>",
    "<li><a href=\"#\">Travel (10)</a></li>": "<li><a href=\"#\">Nông trại (10)</a></li>",
    "<h4>Recent News</h4>": "<h4>Bài viết mới</h4>",
    "<h4>Search By</h4>": "<h4>Từ khóa</h4>",
    "<a href=\"#\">Apple</a>": "<a href=\"#\">Trái cây</a>",
    "<a href=\"#\">Beauty</a>": "<a href=\"#\">Sống xanh</a>",
    "<a href=\"#\">Fruit</a>": "<a href=\"#\">Nông sản</a>",
    "<a href=\"#\">Healthy Food</a>": "<a href=\"#\">Thực phẩm sạch</a>",
    "<a href=\"#\">Lifestyle</a>": "<a href=\"#\">Lối sống xanh</a>",
    "09 Kinds Of Vegetables<br /> Protect The Liver": "Cách bảo quản rau củ<br /> giữ tươi lâu hơn",
    "Tips You To Balance<br /> Nutrition Meal Day": "Bữa cơm gia đình<br /> cân bằng hơn",
    "4 Principles Help You Lose <br />Weight With Vegetables": "Đi chợ nông sản<br /> mua đúng cách",
    "MAR 05, 2019": "[ngày đăng]",
    "placeholder=\"Search...\"": "placeholder=\"Tìm bài viết...\"",
}

def common_blog(s, fname):
    for k, v in SIDEBAR.items():
        if k in s:
            s = s.replace(k, v)
    s = s.replace("May 4,2019", "[ngày đăng]")
    s = s.replace("READ MORE", "XEM THÊM")
    s = rx(s, fname, r"Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam\s*quaerat\s*",
           "Gợi ý ngắn gọn giúp bạn chuẩn bị bữa ăn từ nguyên liệu tươi mỗi ngày. ")
    s = rx(s, fname, r"<div class=\"blog__sidebar__item__tags\">", '<div class="blog__sidebar__item__tags">')
    return s

# ---------- BLOG ----------
f = "blog.html"; s = load(f)
s = FONT_OLD in s and s.replace(FONT_OLD, FONT_NEW) or s
s = common_blog(s, f)
s = rep(s, f, "<span>Blog</span>", "<span>Tin tức</span>")
s = rep(s, f, "<h2>Blog</h2>", "<h2>Tin tức</h2>")
s = rep(s, f, "<h5><a href=\"#\">The Moment You Need To Remove Garlic From The Menu</a></h5>",
        "<h5><a href=\"#\">Bảo quản rau củ tươi lâu hơn trong tủ lạnh</a></h5>")
s = seq(s, f, "<h5><a href=\"#\">Mẹo nấu ăn đơn giản hơn</a></h5>", [
    "<h5><a href=\"#\">Mẹo nấu ăn đơn giản hơn</a></h5>",
    "<h5><a href=\"#\">Chọn trái cây theo mùa</a></h5>",
    "<h5><a href=\"#\">Mẹo chọn trứng tươi</a></h5>"])
save(f, s)

# ---------- BLOG DETAILS ----------
f = "blog-details.html"; s = load(f)
s = s.replace(FONT_OLD, FONT_NEW)
s = common_blog(s, f)
s = rep(s, f, "<h2>The Moment You Need To Remove Garlic From The Menu</h2>", "<h2>Bảo quản rau củ tươi lâu hơn trong tủ lạnh</h2>")
s = rep(s, f, "<li>By Michael Scofield</li>", "<li>Đăng bởi Ecco Mart</li>")
s = rep(s, f, "<li>January 14, 2019</li>", "<li>[ngày đăng]</li>")
s = rep(s, f, "<li>8 Comments</li>", "<li>8 bình luận</li>")
s = rx(s, f, r'<div class="blog__details__text">.*?(?=<div class="blog__details__content">)',
       '''<div class="blog__details__text">
                        <img src="img/blog/details/details-pic.jpg" alt="">
                        <p>Rau củ và trái cây giữ được độ tươi lâu hơn khi được bảo quản đúng cách. Bài viết này gợi ý vài thói quen đơn giản khi đi chợ và cất trữ trong gia đình.</p>
                        <h3>Chọn nguyên liệu tươi ngay từ đầu</h3>
                        <p>Quan sát màu sắc, độ căng và phần cuống của từng loại. Nên mua vừa đủ dùng trong vài ngày để hạn chế bỏ đi.</p>
                        <p>[Nội dung mẫu, thay bằng nội dung bài viết thật trước khi đăng.]</p>
                    </div>
                    ''')
s = rep(s, f, "<h6>Michael Scofield</h6>", "<h6>Ecco Mart</h6>")
s = rep(s, f, "<span>Admin</span>", "<span>Biên tập viên</span>")
s = rep(s, f, "<li><span>Categories:</span> Food</li>", "<li><span>Danh mục:</span> Mẹo bếp</li>")
s = rep(s, f, "<li><span>Tags:</span> All, Trending, Cooking, Healthy Food, Life Style</li>",
        "<li><span>Thẻ:</span> Rau củ, Nấu ăn, Thực phẩm sạch, Sống xanh</li>")
s = rep(s, f, "<h2>Post You May Like</h2>", "<h2>Bài viết liên quan</h2>")
s = rx(s, f, r"Sed quia non numquam modi tempora indunt ut labore et dolore magnam aliquam quaerat ",
       "Gợi ý ngắn gọn giúp bạn chuẩn bị bữa ăn từ nguyên liệu tươi mỗi ngày. ")
s = seq(s, f, "<h5><a href=\"#\">Mẹo nấu ăn đơn giản hơn</a></h5>", ["<h5><a href=\"#\">Mẹo nấu ăn đơn giản hơn</a></h5>"])
save(f, s)

# ---------- CHECKOUT ----------
f = "checkout.html"; s = load(f)
s = s.replace(FONT_OLD, FONT_NEW)
s = rx(s, f, r'Have a coupon\? <a href="#">Click here</a> to enter your code', 'Có mã giảm giá? <a href="#">Nhấn vào đây</a> để nhập mã.')
s = rep(s, f, "<h4>Billing Details</h4>", "<h4>Thông tin thanh toán</h4>")
for a, b in [
    ("<p>Fist Name<span>*</span></p>", "<p>Họ<span>*</span></p>"),
    ("<p>Last Name<span>*</span></p>", "<p>Tên<span>*</span></p>"),
    ("<p>Country<span>*</span></p>", "<p>Quốc gia<span>*</span></p>"),
    ("<p>Address<span>*</span></p>", "<p>Địa chỉ<span>*</span></p>"),
    ('placeholder="Street Address"', 'placeholder="Số nhà, tên đường"'),
    ('placeholder="Apartment, suite, unite ect (optinal)"', 'placeholder="Phường/Xã, căn hộ (không bắt buộc)"'),
    ("<p>Town/City<span>*</span></p>", "<p>Quận/Huyện<span>*</span></p>"),
    ("<p>Country/State<span>*</span></p>", "<p>Tỉnh/Thành phố<span>*</span></p>"),
    ("<p>Postcode / ZIP<span>*</span></p>", "<p>Mã bưu điện (không bắt buộc)<span></span></p>"),
    ("<p>Phone<span>*</span></p>", "<p>Số điện thoại<span>*</span></p>"),
    ("<p>Account Password<span>*</span></p>", "<p>Mật khẩu<span>*</span></p>"),
    ('placeholder="Notes about your order, e.g. special notes for delivery."', 'placeholder="Ghi chú về đơn hàng, ví dụ: lưu ý khi giao hàng."'),
    ("<p>Order notes<span>*</span></p>", "<p>Ghi chú đơn hàng<span></span></p>"),
    ("Create an account?", "Tạo tài khoản?"),
    ("Ship to a different address?", "Giao đến địa chỉ khác?"),
    ("Check Payment", "Thanh toán khi nhận hàng (COD)"),
    ("<label for=\"paypal\">\n                                        Paypal", "<label for=\"paypal\">\n                                        Chuyển khoản ngân hàng"),
    ("PLACE ORDER", "ĐẶT HÀNG"),
    ("<h4>Your Order</h4>", "<h4>Đơn hàng của bạn</h4>"),
    ("Products <span>Total</span>", "Sản phẩm <span>Thành tiền</span>"),
    ("<li>Vegetable’s Package <span>$75.99</span></li>", "<li>Chuối vàng (1 kg) <span>25.000đ</span></li>"),
    ("<li>Fresh Vegetable <span>$151.99</span></li>", "<li>Ổi tươi (1 kg) <span>35.000đ</span></li>"),
    ("<li>Organic Bananas <span>$53.99</span></li>", "<li>Nho tím (1 kg) <span>95.000đ</span></li>"),
    ("Subtotal <span>$750.99</span>", "Tạm tính <span>155.000đ</span>"),
    ("Total <span>$750.99</span>", "Tổng cộng <span>155.000đ</span>"),
    ("ut labore et dolore magna aliqua.", "ut labore et dolore magna aliqua."),
]:
    s = rep(s, f, a, b)
s = rx(s, f, r"Lorem ipsum dolor sit amet, consectetur adip elit, sed do eiusmod tempor incididunt\s*ut labore et dolore magna aliqua\.",
       "Thanh toán khi nhận hàng hoặc chuyển khoản trước khi giao.")
s = rx(s, f, r"Create an account by entering the information below\. If you are a returning customer\s*please login at the top of the page",
       "Tạo tài khoản bằng cách nhập thông tin bên dưới. Nếu bạn đã có tài khoản, vui lòng đăng nhập ở đầu trang.")
s = rep(s, f, "<h2>Thanh toán</h2>", "<h2>Thanh toán</h2>")
save(f, s)

# ---------- CONTACT ----------
f = "contact.html"; s = load(f)
s = s.replace(FONT_OLD, FONT_NEW)
s = rep(s, f, "<span>Contact Us</span>", "<span>Liên hệ</span>")
for a, b in [
    ("<h4>Phone</h4>", "<h4>Điện thoại</h4>"),
    ("<p>+01-3-8888-6868</p>", "<p>1900 1234</p>"),
    ("<h4>Address</h4>", "<h4>Địa chỉ</h4>"),
    ("<p>60-49 Road 11378 New York</p>", "<p>TP. Hồ Chí Minh</p>"),
    ("<h4>Open time</h4>", "<h4>Giờ mở cửa</h4>"),
    ("<p>10:00 am to 23:00 pm</p>", "<p>[cập nhật giờ mở cửa]</p>"),
    ("<p>info@eccomart.vn</p>", "<p>eccomart@gmail.com</p>"),
    ("<h4>New York</h4>", "<h4>Ecco Mart</h4>"),
    ("<li>Phone: +12-345-6789</li>", "<li>Điện thoại: 1900 1234</li>"),
    ("<li>Add: 16 Creek Ave. Farmingdale, NY</li>", "<li>Địa chỉ: TP. Hồ Chí Minh</li>"),
    ("<h2>Leave Message</h2>", "<h2>Gửi lời nhắn cho chúng tôi</h2>"),
    ('placeholder="Your name"', 'placeholder="Họ và tên"'),
    ('placeholder="Your Email"', 'placeholder="Email"'),
    ('placeholder="Your message"', 'placeholder="Nội dung lời nhắn"'),
    ("SEND MESSAGE", "GỬI LỜI NHẮN"),
]:
    s = rep(s, f, a, b)
s = rx(s, f, r'src="https://www\.google\.com/maps/embed\?[^"]*"', 'src="https://www.google.com/maps?q=Ho+Chi+Minh+City&output=embed"')
save(f, s)

# ---------- CART ----------
f = "shoping-cart.html"; s = load(f)
s = s.replace(FONT_OLD, FONT_NEW)
s = rep(s, f, "<span>Cart</span>", "<span>Giỏ hàng</span>")
for a, b in [
    ('<th class="shoping__product">Products</th>', '<th class="shoping__product">Sản phẩm</th>'),
    ("<th>Price</th>", "<th>Đơn giá</th>"),
    ("<th>Quantity</th>", "<th>Số lượng</th>"),
    ("<th>Total</th>", "<th>Thành tiền</th>"),
    ("<h5>Vegetable’s Package</h5>", "<h5>Chuối vàng (1 kg)</h5>"),
    ("<h5>Fresh Garden Vegetable</h5>", "<h5>Ổi tươi (1 kg)</h5>"),
    ("<h5>Organic Bananas</h5>", "<h5>Nho tím (1 kg)</h5>"),
    ("$55.00", "25.000đ"), ("$110.00", "25.000đ"),
    ("$39.00", "35.000đ"), ("$39.99", "35.000đ"),
    ("$69.00", "95.000đ"), ("$69.99", "95.000đ"),
    ("CONTINUE SHOPPING", "TIẾP TỤC MUA SẮM"),
    ("Upadate Cart", "Cập nhật giỏ hàng"),
    ("<h5>Discount Codes</h5>", "<h5>Mã giảm giá</h5>"),
    ('placeholder="Enter your coupon code"', 'placeholder="Nhập mã giảm giá"'),
    ("APPLY COUPON", "ÁP DỤNG"),
    ("<h5>Cart Total</h5>", "<h5>Tổng giỏ hàng</h5>"),
    ("Subtotal <span>$454.98</span>", "Tạm tính <span>155.000đ</span>"),
    ("Total <span>$454.98</span>", "Tổng cộng <span>155.000đ</span>"),
    ("PROCEED TO CHECKOUT", "TIẾN HÀNH THANH TOÁN"),
]:
    s = rep(s, f, a, b)
s = rx(s, f, r'<img src="img/cart/cart-\d\.jpg" alt="">', '<span class="eco-cart__ph">[Ảnh]</span>')
save(f, s)

print("MISSES:")
for m in MISS:
    print(m)
