import re
ROOT = "/Users/thanhmai/eccomart/"
idx = open(ROOT + "index.html", encoding="utf-8").read()
sg = open(ROOT + "shop-grid.html", encoding="utf-8").read()

# 1. Category block from index
cs = idx.index("<!-- Categories Section Begin -->")
ce = idx.index("<!-- Categories Section End -->") + len("<!-- Categories Section End -->")
cats_block = idx[cs:ce]

# 2. Featured product cards from index (names, units, prices)
items = re.findall(
    r'<h6><a href="#">(.*?)</a></h6>\s*<p class="eco-product__unit">(.*?)</p>\s*'
    r'<div class="eco-product__bottom"><span class="eco-price">(.*?)</span>',
    idx, re.S)
cards = []
for name, unit, price in items:
    cards.append(f'''                    <div class="col-lg-4 col-md-6 col-6">
                        <div class="eco-product">
                            <div class="eco-product__pic eco-product__pic--placeholder"><span>[Ảnh]</span></div>
                            <h6><a href="#">{name}</a></h6>
                            <p class="eco-product__unit">{unit}</p>
                            <div class="eco-product__bottom"><span class="eco-price">{price}</span><a href="#" class="eco-add">Thêm vào giỏ</a></div>
                        </div>
                    </div>''')

cat_names = ["Rau củ tươi", "Trái cây nhập khẩu", "Thịt và hải sản", "Trứng và sữa",
             "Thức uống dinh dưỡng", "Thực phẩm hữu cơ", "Ngũ cốc và hạt", "Thực phẩm chế biến"]
cat_links = "\n".join(f'                                <li><a href="#">{n}</a></li>' for n in cat_names)

def check(label, values):
    return "\n".join(f'''                                <label class="eco-check"><input type="checkbox"> {v}</label>''' for v in values)

product = f'''    <!-- Product Section Begin -->
    <section class="product eco-shop spad">
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-5">
                    <div class="sidebar">
                        <div class="sidebar__item">
                            <h4>Danh mục</h4>
                            <ul>
{cat_links}
                            </ul>
                        </div>
                        <div class="sidebar__item">
                            <h4>Khoảng giá</h4>
                            <div class="price-range-wrap">
                                <div class="price-range ui-slider ui-corner-all ui-slider-horizontal ui-widget ui-widget-content"
                                    data-min="10" data-max="540">
                                    <div class="ui-slider-range ui-corner-all ui-widget-header"></div>
                                    <span tabindex="0" class="ui-slider-handle ui-corner-all ui-state-default"></span>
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
{check("cert", ["Organic", "VietGAP", "Không nhựa", "Nông trại địa phương"])}
                        </div>
                        <div class="sidebar__item">
                            <h4>Nguồn gốc</h4>
{check("origin", ["Nông trại Việt Nam", "Nhập khẩu"])}
                        </div>
                    </div>
                </div>
                <div class="col-lg-9 col-md-7">
                    <div class="eco-shop__bar">
                        <div class="eco-section-head">
                            <h2>Tất cả sản phẩm</h2>
                            <span class="eco-shop__count">{len(items)} sản phẩm</span>
                        </div>
                        <div class="eco-shop__sort">
                            <span>Sắp xếp</span>
                            <select>
                                <option value="new">Mới nhất</option>
                                <option value="asc">Giá tăng dần</option>
                                <option value="desc">Giá giảm dần</option>
                            </select>
                        </div>
                    </div>
                    <div class="row">
{chr(10).join(cards)}
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Product Section End -->
'''

# Replace everything from breadcrumb end to footer begin
bs = sg.index("<!-- Breadcrumb Section End -->") + len("<!-- Breadcrumb Section End -->")
fs = sg.index("<!-- Footer Section Begin -->")
new = sg[:bs] + "\n\n    " + cats_block + "\n\n" + product + "\n    " + sg[fs:]

# Text / font fixes
new = new.replace("family=Cairo:wght@200;300;400;600;900", "family=Nunito:wght@400;600;700;800;900")
new = new.replace("<span>Shop</span>", "<span>Cửa hàng</span>")
open(ROOT + "shop-grid.html", "w", encoding="utf-8").write(new)
print("cards:", len(items), "ok")
