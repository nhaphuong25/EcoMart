/* Dữ liệu sản phẩm eccomart: NGUỒN DUY NHẤT cho trang chủ, cửa hàng và chi tiết sản phẩm.
   File này được tạo từ trang admin-products.html. Đơn vị giá là đồng; null = chưa có giá. */

window.ECCO_CATEGORIES = [
    {
        "key": "rau-cu",
        "name": "Rau củ tươi"
    },
    {
        "key": "trai-cay",
        "name": "Trái cây"
    },
    {
        "key": "thit-hai-san",
        "name": "Thịt và hải sản"
    },
    {
        "key": "trung-sua",
        "name": "Trứng và sữa"
    },
    {
        "key": "do-uong",
        "name": "Thức uống dinh dưỡng"
    },
    {
        "key": "huu-co",
        "name": "Thực phẩm hữu cơ"
    },
    {
        "key": "ngu-coc",
        "name": "Ngũ cốc và hạt"
    },
    {
        "key": "che-bien",
        "name": "Thực phẩm chế biến"
    }
];

window.ECCO_PRODUCTS = [
    {
        "id": "trung-va-sua-01",
        "name": "Trứng gà ta thả vườn",
        "cat": "trung-sua",
        "image": "img/products/trung-ga-ta.jpg",
        "images": [
            "img/products/trung-ga-ta.jpg"
        ],
        "tags": [
            "Thả vườn"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Hộp 10 quả",
                "price": 30000
            },
            {
                "id": "u2",
                "label": "Hộp 30 quả",
                "price": 85000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "30 ngày [xác nhận theo nhà cung cấp]",
        "storage": "Ngăn mát tủ lạnh (2–5°C), đầu nhọn hướng xuống dưới.",
        "shortDesc": "Trứng gà ta có kích thước nhỏ hơn trứng gà công nghiệp, vỏ thường dày và màu nâu. Là món quen thuộc trong bữa cơm gia đình.",
        "description": "Trứng gà ta thả vườn được thu hoạch từ gà nuôi trong môi trường tự nhiên, có không gian vận động và kiếm ăn. Trứng thường có kích thước vừa hoặc nhỏ, vỏ màu trắng ngà, kem hoặc nâu nhạt tùy giống gà. Lòng đỏ có màu vàng từ nhạt đến đậm, lòng trắng trong và có độ kết dính tự nhiên.",
        "usage": "Luộc, chiên, kho hoặc đánh làm canh."
    },
    {
        "id": "rau-cu-tuoi-01",
        "name": "Cà rốt",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_01_Carot.PNG",
        "images": [
            "img/products/Vegetables_01_Carot.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 20,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 25000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C. Nên để trong túi hoặc hộp bảo quản rau củ.",
        "shortDesc": "Cà rốt có màu cam tự nhiên, củ chắc, vị ngọt nhẹ, giàu beta-carotene. Phù hợp chế biến nhiều món ăn.",
        "description": "XUẤT XỨ: Đà Lạt, Lâm Đồng, Việt Nam.\n\nTHÀNH PHẦN: 100% cà rốt tươi, chứa beta-carotene, vitamin A, vitamin K, vitamin C và chất xơ tự nhiên.\n\nTHÔNG TIN SẢN PHẨM: Cà rốt Đà Lạt được tuyển chọn kỹ lưỡng, đảm bảo độ tươi ngon với màu cam tự nhiên, củ chắc, bề mặt nhẵn và vị ngọt thanh đặc trưng. Sản phẩm có hàm lượng beta-carotene dồi dào, là nguyên liệu giàu dinh dưỡng, góp phần làm phong phú thực đơn hằng ngày. Với hương vị dễ kết hợp, cà rốt thích hợp để chế biến nhiều món ăn như súp, canh, salad, món xào, món hấp, món luộc hoặc nước ép.\n\nHƯỚNG DẪN SỬ DỤNG: Rửa sạch dưới vòi nước, loại bỏ phần vỏ nếu cần và sơ chế theo nhu cầu. Có thể sử dụng trực tiếp sau khi sơ chế hoặc chế biến thành các món ăn tùy thích.\n\nHƯỚNG DẪN BẢO QUẢN: Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C, đặt trong túi hoặc hộp chuyên dụng để giữ độ tươi. Tránh ánh nắng trực tiếp, hạn chế để sản phẩm ở môi trường ẩm ướt và nên sử dụng trong thời gian phù hợp để đảm bảo chất lượng.",
        "usage": "Rửa sạch, gọt vỏ và cắt thành miếng vừa ăn. Có thể luộc, hấp, xào, nấu canh hoặc ép nước."
    },
    {
        "id": "rau-cu-tuoi-02",
        "name": "Khoai tây",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_02_Khoai.PNG",
        "images": [
            "img/products/Vegetables_02_Khoai.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 22000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Không bảo quản chung với hành tây.",
        "shortDesc": "Khoai tây có vỏ vàng, ruột vàng nhạt, củ chắc và vị bùi tự nhiên. Thích hợp chế biến nhiều món ăn.",
        "description": "Khoai tây tươi 100%, chứa tinh bột, carbohydrate, kali, vitamin C, vitamin B6 và chất xơ.",
        "usage": "Rửa sạch, gọt vỏ và cắt miếng. Có thể chiên, hấp, luộc, nghiền hoặc nấu súp."
    },
    {
        "id": "thit-va-hai-san-01",
        "name": "Thịt heo ba rọi",
        "cat": "thit-hai-san",
        "image": "img/products/thịt-ba-rọi-1.jpg",
        "images": [
            "img/products/thịt-ba-rọi-1.jpg",
            "img/products/thịt-ba-rọi-2.jpg",
            "img/products/thịt-ba-rọi.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 62500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 125000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông tùy thời gian sử dụng",
        "shortDesc": "Thịt heo ba rọi có sự kết hợp hài hòa giữa nạc và mỡ, mềm béo vừa phải, phù hợp với nhiều món ăn gia đình.",
        "description": "Thịt heo ba rọi được cắt từ phần bụng heo, có các lớp nạc và mỡ xen kẽ đều nhau. Thịt mềm, không quá khô, thích hợp chế biến thành nhiều món ăn từ truyền thống đến hiện đại.\nVì sao chọn thịt ba rọi tại Ecco Mart?\nThịt được chọn lọc từ nguồn cung uy tín.\nĐóng khay sạch sẽ, tiện lợi.\nCó thông tin nguồn gốc rõ ràng.\nPhù hợp với nhiều cách chế biến.",
        "usage": "Gợi ý món ngon: Thịt kho trứng, ba rọi chiên giòn, thịt luộc, ba rọi nướng."
    },
    {
        "id": "thit-va-hai-san-02",
        "name": "Thịt heo nạc vai",
        "cat": "thit-hai-san",
        "image": "img/products/thịt-heo-nạc-vai-1.jpg",
        "images": [
            "img/products/thịt-heo-nạc-vai-1.jpg",
            "img/products/thịt-heo-nạc-vai-2.jpg",
            "img/products/thịt-heo-nạc-vai.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 57500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 115000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Thịt heo nạc vai có độ mềm và độ dai vừa phải, xen kẽ một ít mỡ, thích hợp cho các món xào, kho và nướng.",
        "description": "Mô tả\nThịt nạc vai được lấy từ phần vai heo, có kết cấu mềm và các vân mỡ phân bố tự nhiên. Nhờ độ ẩm và vị ngọt thịt, sản phẩm phù hợp với nhiều món ăn thường ngày.\nVì sao chọn thịt nạc vai tại Ecco Mart?\nThịt được tuyển chọn kỹ lưỡng.\nTỷ lệ nạc và mỡ hài hòa.\nĐóng gói tiện lợi, dễ sử dụng.\nPhù hợp cho nhiều món ăn.",
        "usage": "Gợi ý món ngon: Thịt viên sốt cà chua, thịt nướng, thịt kho tiêu, thịt băm rang."
    },
    {
        "id": "thit-va-hai-san-03",
        "name": "Thịt bò thăn",
        "cat": "thit-hai-san",
        "image": "img/products/thịt-bò-thăn-1.jpg",
        "images": [
            "img/products/thịt-bò-thăn-1.jpg",
            "img/products/thịt-bò-thăn-2.jpg",
            "img/products/thịt-bò-thăn.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "300g",
                "price": 84000
            },
            {
                "id": "u2",
                "label": "500g",
                "price": 140000
            },
            {
                "id": "u3",
                "label": "1kg",
                "price": 280000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Thịt bò thăn có thớ thịt mềm, màu đỏ tươi tự nhiên, vị ngọt đặc trưng, phù hợp cho các món ăn giàu dinh dưỡng.",
        "description": "Thịt bò thăn là phần thịt có kết cấu mềm, ít gân và có màu đỏ đặc trưng. Sản phẩm được cắt thành từng phần tiện lợi, giữ được hương vị tự nhiên và thích hợp cho nhiều món ăn.\nVì sao chọn thịt bò thăn tại Ecco Mart?\nThịt được chọn lọc từ nguồn cung uy tín.\nThớ thịt mềm, dễ chế biến.\nĐóng gói sạch sẽ, tiện lợi.\nCó thông tin nguồn gốc rõ ràng.",
        "usage": "Gợi ý món ngon: Bò lúc lắc, bò bít tết, bò xào hành tây, bò nhúng lẩu."
    },
    {
        "id": "thit-va-hai-san-04",
        "name": "Ức gà phi lê",
        "cat": "thit-hai-san",
        "image": "img/products/Ức-gà-phi-lê-1.jpg",
        "images": [
            "img/products/Ức-gà-phi-lê-1.jpg",
            "img/products/Ức-gà-phi-lê-2.jpg",
            "img/products/Ức-gà-phi-lê.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 42500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 85000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Ức gà phi lê ít mỡ, giàu protein, có thớ thịt mềm, thích hợp cho thực đơn ăn uống lành mạnh mỗi ngày.",
        "description": "Ức gà phi lê được lọc bỏ xương và da, giữ lại phần thịt nạc có màu hồng nhạt tự nhiên. Sản phẩm dễ sơ chế, giàu protein và phù hợp với nhiều chế độ ăn uống.\nVì sao chọn ức gà tại Ecco Mart?\nĐã được lọc xương, tiện chế biến.\nThịt được đóng gói cẩn thận.\nPhù hợp với thực đơn lành mạnh.\nDễ kết hợp cùng rau củ.",
        "usage": "Gợi ý món ngon: Ức gà áp chảo, salad gà, gà xé phay, ức gà sốt mật ong."
    },
    {
        "id": "thit-va-hai-san-05",
        "name": "Cá hồi phi lê",
        "cat": "thit-hai-san",
        "image": "img/products/Cá-hồi-phi-lê-1.jpg",
        "images": [
            "img/products/Cá-hồi-phi-lê-1.jpg",
            "img/products/Cá-hồi-phi-lê-2.jpg",
            "img/products/Cá-hồi-phi-lê.jpg"
        ],
        "tags": [
            "Hải sản tươi"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "200g",
                "price": 70000
            },
            {
                "id": "u2",
                "label": "500g",
                "price": 135000
            },
            {
                "id": "u3",
                "label": "1kg",
                "price": 350000
            }
        ],
        "origin": "Na Uy",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông theo hướng dẫn",
        "shortDesc": "Cá hồi phi lê có thịt màu cam hồng đẹp mắt, vị béo đặc trưng, giàu omega-3 và phù hợp với nhiều món ăn bổ dưỡng.",
        "description": "Cá hồi phi lê được cắt thành từng phần, có thịt mềm, màu cam hồng và hương vị béo tự nhiên. Sản phẩm cung cấp protein cùng các chất béo có lợi, phù hợp cho thực đơn gia đình.\nVì sao chọn cá hồi tại Ecco Mart?\nCó thông tin xuất xứ rõ ràng.\nĐược sơ chế và đóng gói tiện lợi.\nGiàu protein và omega-3.\nPhù hợp với nhiều món ăn hiện đại.",
        "usage": "Gợi ý món ngon: Cá hồi áp chảo, cá hồi sốt cam, cháo cá hồi, salad cá hồi."
    },
    {
        "id": "thit-va-hai-san-06",
        "name": "Cá basa phi lê",
        "cat": "thit-hai-san",
        "image": null,
        "images": [],
        "tags": [
            "Hải sản tươi"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 37500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 75000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn đông hoặc ngăn mát theo hướng dẫn",
        "shortDesc": "Cá basa phi lê có thịt trắng, mềm, ít xương, vị ngọt nhẹ, phù hợp với những bữa cơm gia đình.",
        "description": "Cá basa phi lê được lọc bỏ xương, giữ lại phần thịt trắng mềm và có độ béo nhẹ. Sản phẩm dễ chế biến, thuận tiện cho việc chuẩn bị bữa ăn nhanh chóng.\nVì sao chọn cá basa tại Ecco Mart?\nĐã được lọc xương tiện lợi.\nThịt mềm, dễ ăn.\nĐóng gói sạch sẽ.\nGiá thành phù hợp với gia đình.",
        "usage": "Gợi ý món ngon: Cá basa kho tộ, cá basa chiên giòn, cá basa sốt cà chua, canh chua cá basa."
    },
    {
        "id": "thit-va-hai-san-07",
        "name": "Tôm sú tươi",
        "cat": "thit-hai-san",
        "image": "img/products/tôm-sú-tươi-1.jpg",
        "images": [
            "img/products/tôm-sú-tươi-1.jpg",
            "img/products/tôm-sú-tươi-2.jpg",
            "img/products/tôm-sú-tươi.jpg"
        ],
        "tags": [
            "Hải sản tươi"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 110000
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 220000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Tôm sú tươi có kích thước lớn, thịt chắc, vị ngọt tự nhiên, thích hợp cho các bữa ăn gia đình và những dịp sum họp.",
        "description": "Tôm sú có lớp vỏ sọc đặc trưng, phần thịt chắc và vị ngọt tự nhiên. Sản phẩm được tuyển chọn, sơ chế và đóng gói cẩn thận, phù hợp với nhiều cách chế biến.\nVì sao chọn tôm sú tại Ecco Mart?\nTôm được tuyển chọn kỹ lưỡng.\nThịt chắc, vị ngọt tự nhiên.\nCó thông tin nguồn gốc rõ ràng.\nPhù hợp với nhiều món ăn.",
        "usage": "Gợi ý món ngon: Tôm hấp sả, tôm rang me, tôm nướng muối ớt, tôm rim thịt."
    },
    {
        "id": "thit-va-hai-san-08",
        "name": "Mực ống tươi",
        "cat": "thit-hai-san",
        "image": "img/products/Mực-ống-tươi-1.jpg",
        "images": [
            "img/products/Mực-ống-tươi-1.jpg",
            "img/products/Mực-ống-tươi-2.jpg",
            "img/products/Mực-ống-tươi.jpg"
        ],
        "tags": [
            "Hải sản tươi"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 95000
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 190000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Mực ống tươi có thân dài, thịt trắng giòn, vị ngọt tự nhiên, là nguyên liệu quen thuộc trong nhiều món hải sản hấp dẫn.",
        "description": "Mực ống có thân hình thuôn dài, phần thịt trắng và độ giòn đặc trưng. Sản phẩm được sơ chế, đóng gói tiện lợi, giúp tiết kiệm thời gian chuẩn bị nguyên liệu.\nVì sao chọn mực ống tại Ecco Mart?\nĐược tuyển chọn từ nguồn cung uy tín.\nThịt mực có độ giòn tự nhiên.\nĐóng gói tiện lợi, dễ bảo quản.\nThích hợp cho nhiều món hải sản.",
        "usage": "Gợi ý món ngon: Mực hấp gừng, mực xào rau củ, mực chiên giòn, mực nhồi thịt."
    },
    {
        "id": "thit-va-hai-san-09",
        "name": "Cá thu cắt khúc",
        "cat": "thit-hai-san",
        "image": "img/products/Cá-thu-cắt-khúc-1.jpg",
        "images": [
            "img/products/Cá-thu-cắt-khúc-1.jpg",
            "img/products/Cá-thu-cắt-khúc-2.jpg",
            "img/products/Cá-thu-cắt-khúc.jpg"
        ],
        "tags": [
            "Hải sản tươi"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 90000
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 180000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Cá thu cắt khúc có thịt chắc, ít xương dăm, vị béo thơm tự nhiên, thích hợp chế biến thành nhiều món ăn đậm đà.",
        "description": "Cá thu được cắt thành từng khúc vừa ăn, có phần thịt chắc, màu trắng ngà và vị béo đặc trưng. Sản phẩm thuận tiện trong sơ chế, dễ dàng kết hợp với nhiều loại gia vị.\nVì sao chọn cá thu tại Ecco Mart?\nĐược cắt khúc tiện lợi.\nThịt cá chắc, vị béo tự nhiên.\nĐóng gói sạch sẽ, dễ bảo quản.\nPhù hợp với bữa cơm gia đình.",
        "usage": "Gợi ý món ngon: Cá thu sốt cà chua, cá thu chiên nước mắm, cá thu kho thơm, cá thu nướng."
    },
    {
        "id": "thit-va-hai-san-10",
        "name": "Sườn non heo",
        "cat": "thit-hai-san",
        "image": "img/products/Sườn-non-heo-1.jpg",
        "images": [
            "img/products/Sườn-non-heo-1.jpg",
            "img/products/Sườn-non-heo-2.jpg",
            "img/products/Sườn-non-heo.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 82500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 165000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Sườn non heo có phần thịt mềm xen lẫn xương nhỏ, vị ngọt tự nhiên, phù hợp chế biến nhiều món ăn hấp dẫn.",
        "description": "Sườn non được cắt thành từng miếng vừa ăn, có phần thịt mềm và lớp mỡ xen kẽ tạo độ béo tự nhiên. Sản phẩm dễ sơ chế, thích hợp cho các bữa cơm gia đình.\nVì sao chọn sườn non tại Ecco Mart?\nMiếng sườn được tuyển chọn kỹ.\nCắt khúc tiện lợi khi chế biến.\nĐóng gói sạch sẽ, dễ bảo quản.\nPhù hợp với nhiều món ăn.",
        "usage": "Gợi ý món ngon: Sườn xào chua ngọt, sườn rim mặn ngọt, canh sườn củ quả, sườn nướng mật ong."
    },
    {
        "id": "thit-va-hai-san-11",
        "name": "Cánh gà",
        "cat": "thit-hai-san",
        "image": "img/products/Cánh-gà-1.jpg",
        "images": [
            "img/products/Cánh-gà-1.jpg",
            "img/products/Cánh-gà-2.jpg",
            "img/products/Cánh-gà.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 47500
            },
            {
                "id": "u2",
                "label": "1kg",
                "price": 95000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn đông hoặc ngăn mát",
        "shortDesc": "Cánh gà có lớp da mềm, phần thịt chắc và hương vị thơm ngon, thích hợp chế biến thành nhiều món ăn quen thuộc.",
        "description": "Cánh gà được tuyển chọn từ nguồn cung uy tín, có phần thịt vừa phải và lớp da bên ngoài. Sản phẩm dễ tẩm ướp, thích hợp cho những bữa ăn gia đình hoặc các buổi tiệc nhỏ.\nVì sao chọn cánh gà tại Ecco Mart?\nCánh gà được chọn lọc cẩn thận.\nĐóng gói tiện lợi, dễ sử dụng.\nThịt mềm, dễ thấm gia vị.\nPhù hợp với nhiều cách chế biến.",
        "usage": "Gợi ý món ngon: Cánh gà chiên nước mắm, cánh gà nướng mật ong, cánh gà sốt me, cánh gà chiên giòn."
    },
    {
        "id": "thit-va-hai-san-12",
        "name": "Thịt bò xay",
        "cat": "thit-hai-san",
        "image": "img/products/thịt-bò-xay-1.jpg",
        "images": [
            "img/products/thịt-bò-xay-1.jpg",
            "img/products/thịt-bò-xay-2.jpg",
            "img/products/thịt-bò-xay.jpg"
        ],
        "tags": [
            "Thịt tươi sống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "300g",
                "price": 58500
            },
            {
                "id": "u2",
                "label": "500g",
                "price": 97500
            },
            {
                "id": "u3",
                "label": "1kg",
                "price": 195000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Ngăn mát hoặc ngăn đông",
        "shortDesc": "Thịt bò xay có màu đỏ tươi, kết cấu mềm và vị ngọt đặc trưng, thuận tiện chế biến nhiều món ăn bổ dưỡng.",
        "description": "Thịt bò xay được chế biến từ phần thịt bò tuyển chọn, xay nhỏ vừa phải để thuận tiện cho việc nấu nướng. Sản phẩm giữ được vị ngọt tự nhiên, phù hợp với nhiều món ăn gia đình.\nVì sao chọn thịt bò xay tại Ecco Mart?\nThịt được tuyển chọn kỹ lưỡng.\nXay sẵn, tiết kiệm thời gian.\nĐóng gói tiện lợi.\nPhù hợp với nhiều món ăn.",
        "usage": "Gợi ý món ngon: Bò viên, mì Ý sốt bò bằm, bánh hamburger, bò xào rau củ."
    },
    {
        "id": "thuc-uong-dinh-duong-01",
        "name": "Nước ép cam nguyên chất 100%",
        "cat": "do-uong",
        "image": "img/products/1.nuoccamnguyenchat.jpeg",
        "images": [
            "img/products/1.nuoccamnguyenchat.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 35000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh 2–6°C, sử dụng trong 24 giờ sau khi mở nắp.",
        "shortDesc": "Nước ép từ cam tươi, giàu vitamin C, hương vị chua ngọt tự nhiên.",
        "description": "Thành phần: Nước ép cam nguyên chất, không thêm đường.",
        "usage": "Hướng dẫn sử dụng: Lắc đều, uống trực tiếp, ngon hơn khi uống lạnh."
    },
    {
        "id": "thuc-uong-dinh-duong-02",
        "name": "Nước dừa tươi đóng chai",
        "cat": "do-uong",
        "image": "img/products/2.nuocdua.jpeg",
        "images": [
            "img/products/2.nuocdua.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 500ml",
                "price": 25000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Bảo quản ở 2–6°C, dùng ngay sau khi mở nắp.",
        "storage": "Nơi khô ráo, thoáng mát. Sau khi mở hộp nên để ngăn mát.",
        "shortDesc": "Thức uống giải khát tự nhiên, chứa các chất điện giải.",
        "description": "Thành phần: 100% nước dừa tươi.",
        "usage": "Uống trực tiếp, ngon hơn khi ướp lạnh."
    },
    {
        "id": "thuc-uong-dinh-duong-03",
        "name": "Nước ép cà rốt",
        "cat": "do-uong",
        "image": "img/products/3.Nuocepcarot.jpg",
        "images": [
            "img/products/3.Nuocepcarot.jpg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 30000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh 2–6°C.",
        "shortDesc": "Thức uống từ rau củ, cung cấp beta-carotene.",
        "description": "Thành phần: Cà rốt tươi, nước lọc, không thêm chất tạo màu.",
        "usage": "Hướng dẫn sử dụng: Lắc đều trước khi uống."
    },
    {
        "id": "thuc-uong-dinh-duong-04",
        "name": "Nước ép dứa tươi",
        "cat": "do-uong",
        "image": "img/products/nuocepdua.png",
        "images": [
            "img/products/nuocepdua.png"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 32000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh, tránh ánh nắng trực tiếp.",
        "shortDesc": "Có vị chua ngọt thanh mát, chứa vitamin C.",
        "description": "Thành phần: 100% nước ép dứa.",
        "usage": "Hướng dẫn sử dụng: Uống trực tiếp, lắc đều trước khi dùng."
    },
    {
        "id": "thuc-uong-dinh-duong-05",
        "name": "Sữa hạnh nhân không đường",
        "cat": "do-uong",
        "image": "img/products/5.suahanhnhan.jpeg",
        "images": [
            "img/products/5.suahanhnhan.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Hộp 1L",
                "price": 45000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, sau mở hộp bảo quản lạnh 2–6°C.",
        "shortDesc": "Thức uống có nguồn gốc thực vật, không chứa lactose.",
        "description": "Thành phần: Hạnh nhân, nước, muối biển.",
        "usage": "Hướng dẫn sử dụng: Uống trực tiếp hoặc dùng cùng ngũ cốc."
    },
    {
        "id": "thuc-uong-dinh-duong-06",
        "name": "Sữa yến mạch nguyên chất",
        "cat": "do-uong",
        "image": "img/products/6.suayenmachnguyenchat.WEBP",
        "images": [
            "img/products/6.suayenmachnguyenchat.WEBP"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Hộp 1L",
                "price": 42000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Sau khi mở hộp bảo quản lạnh.",
        "shortDesc": "Sữa thực vật có vị béo nhẹ, phù hợp dùng hằng ngày.",
        "description": "Thành phần: Yến mạch, nước, dầu thực vật, muối.",
        "usage": "Hướng dẫn sử dụng: Lắc đều, uống trực tiếp hoặc pha cà phê."
    },
    {
        "id": "thuc-uong-dinh-duong-07",
        "name": "Nước ép lựu nguyên chất",
        "cat": "do-uong",
        "image": "img/products/nuocluu.png",
        "images": [
            "img/products/nuocluu.png"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 1L",
                "price": 78000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh sau khi mở.",
        "shortDesc": "Có vị chua ngọt đặc trưng, chứa các hợp chất chống oxy hóa tự nhiên.",
        "description": "Thành phần: Nước ép lựu nguyên chất.",
        "usage": "Hướng dẫn sử dụng: Lắc đều và uống trực tiếp."
    },
    {
        "id": "thuc-uong-dinh-duong-08",
        "name": "Nước ép dưa hấu",
        "cat": "do-uong",
        "image": "img/products/7.nuocepduahau.jpeg",
        "images": [
            "img/products/7.nuocepduahau.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 28000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh 2–6°C.",
        "shortDesc": "Thức uống có vị ngọt dịu, nhiều nước, thích hợp giải khát.",
        "description": "Thành phần: Dưa hấu tươi, không thêm đường.",
        "usage": "Hướng dẫn sử dụng: Uống lạnh, lắc nhẹ trước khi dùng."
    },
    {
        "id": "thuc-uong-dinh-duong-09",
        "name": "Trà xanh nguyên chất không đường",
        "cat": "do-uong",
        "image": "img/products/9.traxanhnguyenchat.jpeg",
        "images": [
            "img/products/9.traxanhnguyenchat.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 450ml",
                "price": 22000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Tránh ánh nắng, bảo quản lạnh sau khi mở.",
        "shortDesc": "Trà có hương thơm tự nhiên, vị thanh nhẹ.",
        "description": "Thành phần: Nước, lá trà xanh, không thêm đường.",
        "usage": "Hướng dẫn sử dụng: Uống trực tiếp, ngon hơn khi uống lạnh."
    },
    {
        "id": "thuc-uong-dinh-duong-10",
        "name": "Nước chanh mật ong",
        "cat": "do-uong",
        "image": "img/products/10.nuocchanhmatong.jpeg",
        "images": [
            "img/products/10.nuocchanhmatong.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 30000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh 2–6°C.",
        "shortDesc": "Thức uống có vị chua ngọt hài hòa, hương thơm dịu.",
        "description": "Thành phần: Nước chanh tươi, mật ong, nước lọc.",
        "usage": "Hướng dẫn sử dụng: Uống trực tiếp hoặc thêm đá."
    },
    {
        "id": "thuc-uong-dinh-duong-11",
        "name": "Nước ép chanh dây",
        "cat": "do-uong",
        "image": "img/products/11.nuocepchanhday.JPG",
        "images": [
            "img/products/11.nuocepchanhday.JPG"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 330ml",
                "price": 32000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh sau khi mở nắp.",
        "shortDesc": "Hương vị chua ngọt đặc trưng, thơm tự nhiên.",
        "description": "Thành phần: Nước cốt chanh dây, nước lọc, đường.",
        "usage": "Hướng dẫn sử dụng: Lắc đều trước khi uống, có thể dùng với đá."
    },
    {
        "id": "thuc-uong-dinh-duong-12",
        "name": "Nước nha đam đường phèn",
        "cat": "do-uong",
        "image": "img/products/12.nuocnhadamduongphen.jpeg",
        "images": [
            "img/products/12.nuocnhadamduongphen.jpeg"
        ],
        "tags": [
            "Thức uống"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 450ml",
                "price": 25000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản lạnh, dùng trong thời gian khuyến nghị trên bao bì sau khi mở.",
        "shortDesc": "Thức uống thanh mát, có những miếng nha đam giòn nhẹ.",
        "description": "Thành phần: Nha đam, nước, đường phèn.",
        "usage": "Hướng dẫn sử dụng: Uống trực tiếp, ngon hơn khi để lạnh."
    },
    {
        "id": "thuc-pham-huu-co-01",
        "name": "Bông cải xanh hữu cơ",
        "cat": "huu-co",
        "image": "img/products/1.bongcaixanh.jpeg",
        "images": [
            "img/products/1.bongcaixanh.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "300g",
                "price": 45000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản ngăn mát 2–5°C.",
        "shortDesc": "Rau tươi, giàu chất xơ và vitamin, được trồng theo phương pháp canh tác hữu cơ.",
        "description": "Thành phần: 100% bông cải xanh hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, dùng để luộc, hấp hoặc xào."
    },
    {
        "id": "thuc-pham-huu-co-02",
        "name": "Cà rốt hữu cơ",
        "cat": "huu-co",
        "image": "img/products/2.carothuuco.jpeg",
        "images": [
            "img/products/2.carothuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 35000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "[cập nhật]",
        "storage": "Bảo quản ngăn mát, tránh để nơi ẩm ướt.",
        "shortDesc": "Củ tươi, có vị ngọt tự nhiên, chứa beta-carotene.",
        "description": "Thành phần: 100% cà rốt hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, gọt vỏ và chế biến thành món ăn hoặc nước ép."
    },
    {
        "id": "thuc-pham-huu-co-03",
        "name": "Cà chua hữu cơ",
        "cat": "huu-co",
        "image": "img/products/3.cachuahuuco.jpeg",
        "images": [
            "img/products/3.cachuahuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 42000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản nơi thoáng mát hoặc ngăn mát tủ lạnh.",
        "shortDesc": "Cà chua tươi, mọng nước, có vị chua ngọt tự nhiên.",
        "description": "Thành phần: 100% cà chua hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, ăn trực tiếp hoặc chế biến món ăn."
    },
    {
        "id": "thuc-pham-huu-co-04",
        "name": "Rau cải bó xôi hữu cơ",
        "cat": "huu-co",
        "image": "img/products/rauboxoihuuco.jpeg",
        "images": [
            "img/products/rauboxoihuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": true,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "300g",
                "price": 38000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bọc kín và bảo quản ngăn mát 2–5°C.",
        "shortDesc": "Rau lá xanh, chứa chất xơ, folate và các vitamin.",
        "description": "Thành phần: 100% cải bó xôi hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, dùng nấu canh, xào hoặc làm salad."
    },
    {
        "id": "thuc-pham-huu-co-05",
        "name": "Dưa leo hữu cơ",
        "cat": "huu-co",
        "image": "img/products/5.dualeohuuco.jpeg",
        "images": [
            "img/products/5.dualeohuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "500g",
                "price": 30000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản ngăn mát, tránh nhiệt độ quá thấp.",
        "shortDesc": "Dưa leo tươi, giòn, chứa nhiều nước.",
        "description": "Thành phần: 100% dưa leo hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, ăn trực tiếp hoặc làm salad."
    },
    {
        "id": "thuc-pham-huu-co-06",
        "name": "Táo đỏ hữu cơ",
        "cat": "huu-co",
        "image": "img/products/taodohuuco.jpeg",
        "images": [
            "img/products/taodohuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 95000
            }
        ],
        "origin": "New Zealand",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản ngăn mát 2–5°C.",
        "shortDesc": "Táo có vị ngọt thanh, giòn, cung cấp chất xơ và vitamin.",
        "description": "Thành phần: 100% táo tươi hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Rửa sạch, ăn trực tiếp hoặc làm nước ép."
    },
    {
        "id": "thuc-pham-huu-co-07",
        "name": "Chuối hữu cơ",
        "cat": "huu-co",
        "image": "img/products/chuoihuuco.jpeg",
        "images": [
            "img/products/chuoihuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 45000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Để nơi thoáng mát, tránh ánh nắng trực tiếp.",
        "shortDesc": "Chuối chín tự nhiên, có vị ngọt, chứa kali và chất xơ.",
        "description": "Thành phần: 100% chuối hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Bóc vỏ ăn trực tiếp hoặc dùng làm sinh tố."
    },
    {
        "id": "thuc-pham-huu-co-08",
        "name": "Bơ sáp hữu cơ",
        "cat": "huu-co",
        "image": "img/products/bosaphuuco.jpeg",
        "images": [
            "img/products/bosaphuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 75000
            }
        ],
        "origin": "Đắk Lắk",
        "expiry": "Theo bao bì",
        "storage": "Để nơi thoáng mát cho chín, sau khi chín có thể bảo quản lạnh.",
        "shortDesc": "Bơ có phần thịt dẻo, béo, chứa chất béo không bão hòa.",
        "description": "Thành phần: 100% bơ hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Ăn trực tiếp, làm sinh tố hoặc salad."
    },
    {
        "id": "thuc-pham-huu-co-09",
        "name": "Gạo lứt hữu cơ",
        "cat": "huu-co",
        "image": "img/products/Gaolut.jpeg",
        "images": [
            "img/products/Gaolut.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Túi 1kg",
                "price": 85000
            }
        ],
        "origin": "Sóc Trăng",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, kín khí, tránh côn trùng.",
        "shortDesc": "Gạo giữ lại lớp cám, giàu chất xơ, thích hợp cho chế độ ăn đa dạng.",
        "description": "Thành phần: 100% gạo lứt hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Vo sạch, ngâm trước khi nấu để cơm mềm hơn."
    },
    {
        "id": "thuc-pham-huu-co-10",
        "name": "Yến mạch cán dẹt hữu cơ",
        "cat": "huu-co",
        "image": "img/products/ymachhuuco.jpeg",
        "images": [
            "img/products/ymachhuuco.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Túi 500g",
                "price": 95000
            }
        ],
        "origin": "Úc",
        "expiry": "Theo bao bì",
        "storage": "Đóng kín sau khi sử dụng, để nơi khô thoáng.",
        "shortDesc": "Ngũ cốc nguyên hạt, giàu chất xơ, tiện lợi cho bữa sáng.",
        "description": "Thành phần: 100% yến mạch hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Nấu cháo, pha cùng sữa hoặc làm overnight oats."
    },
    {
        "id": "thuc-pham-huu-co-11",
        "name": "Hạt chia hữu cơ",
        "cat": "huu-co",
        "image": "img/products/hatchia.jpeg",
        "images": [
            "img/products/hatchia.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Túi 500g",
                "price": 110000
            }
        ],
        "origin": "Úc",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản nơi khô ráo, tránh ánh nắng và độ ẩm.",
        "shortDesc": "Hạt giàu chất xơ, omega-3 thực vật và khoáng chất.",
        "description": "Thành phần: 100% hạt chia hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Ngâm với nước, sữa hoặc thêm vào sinh tố, sữa chua."
    },
    {
        "id": "thuc-pham-huu-co-12",
        "name": "Dầu ô liu nguyên chất hữu cơ",
        "cat": "huu-co",
        "image": "img/products/dauoliu.jpeg",
        "images": [
            "img/products/dauoliu.jpeg"
        ],
        "tags": [
            "Thực phẩm"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "Chai 500ml",
                "price": 185000
            }
        ],
        "origin": "Tây Ban Nha",
        "expiry": "Theo bao bì",
        "storage": "Đậy kín nắp, để nơi khô mát, tránh ánh sáng trực tiếp.",
        "shortDesc": "Dầu thực vật ép lạnh, có hương vị đặc trưng, phù hợp chế biến món ăn và trộn salad.",
        "description": "Thành phần: 100% dầu ô liu nguyên chất hữu cơ.",
        "usage": "Hướng dẫn sử dụng: Dùng trộn salad, làm nước sốt hoặc chế biến ở nhiệt độ phù hợp."
    },
    {
        "id": "trai-cay-01",
        "name": "Táo đỏ",
        "cat": "trai-cay",
        "image": "img/products/Fruit_01_TaoDo.PNG",
        "images": [
            "img/products/Fruit_01_TaoDo.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 45000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C. Tránh để gần thực phẩm có mùi mạnh.",
        "shortDesc": "Táo đỏ có vỏ bóng, thịt giòn, vị ngọt thanh và hương thơm tự nhiên. Phù hợp cho bữa ăn nhẹ hằng ngày.",
        "description": "Táo tươi 100%, chứa nước, carbohydrate, chất xơ, vitamin C và các chất chống oxy hóa tự nhiên.",
        "usage": "Rửa sạch dưới vòi nước, có thể gọt vỏ hoặc ăn cả vỏ. Dùng trực tiếp hoặc chế biến thành nước ép, salad."
    },
    {
        "id": "trai-cay-02",
        "name": "Chuối tiêu",
        "cat": "trai-cay",
        "image": "img/products/Fruit_02_ChuoiTieu.PNG",
        "images": [
            "img/products/Fruit_02_ChuoiTieu.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 25000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, thoáng mát. Khi chuối chín, có thể bảo quản trong ngăn mát tủ lạnh.",
        "shortDesc": "Chuối có vị ngọt dịu, thịt mềm, thơm tự nhiên. Là nguồn cung cấp năng lượng và kali cho cơ thể.",
        "description": "Chuối tươi 100%, chứa carbohydrate, kali, vitamin B6, vitamin C và chất xơ.",
        "usage": "Bóc vỏ và ăn trực tiếp. Có thể dùng làm sinh tố, bánh chuối hoặc kết hợp với sữa chua."
    },
    {
        "id": "trai-cay-03",
        "name": "Nho xanh",
        "cat": "trai-cay",
        "image": "img/products/Fruit_03_NhoXanh.PNG",
        "images": [
            "img/products/Fruit_03_NhoXanh.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 85000
            }
        ],
        "origin": "Ninh Thuận",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 0–4°C. Không rửa trước khi cất giữ để hạn chế nhanh hỏng.",
        "shortDesc": "Nho xanh có quả căng mọng, vị ngọt thanh, mọng nước và hương vị đặc trưng.",
        "description": "Nho xanh tươi 100%, chứa nước, carbohydrate, vitamin C, vitamin K và chất chống oxy hóa tự nhiên.",
        "usage": "Rửa sạch trước khi ăn. Có thể ăn trực tiếp, làm nước ép hoặc trang trí món tráng miệng."
    },
    {
        "id": "trai-cay-04",
        "name": "Cam sành",
        "cat": "trai-cay",
        "image": "img/products/Fruit_04_CamSanh.PNG",
        "images": [
            "img/products/Fruit_04_CamSanh.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 30000
            }
        ],
        "origin": "Vĩnh Long",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản nơi thoáng mát hoặc trong ngăn mát tủ lạnh ở nhiệt độ 4–8°C.",
        "shortDesc": "Cam có vỏ xanh pha vàng, ruột mọng nước, vị chua ngọt tự nhiên. Thích hợp ăn trực tiếp hoặc làm nước ép.",
        "description": "Cam tươi 100%, chứa nước, vitamin C, carbohydrate, chất xơ và các hợp chất thực vật tự nhiên.",
        "usage": "Rửa sạch vỏ trước khi bổ hoặc vắt nước. Có thể sử dụng trực tiếp hoặc pha nước cam."
    },
    {
        "id": "trai-cay-05",
        "name": "Thanh long ruột đỏ",
        "cat": "trai-cay",
        "image": "img/products/Fruit_05_ThanhLongDo.JPG",
        "images": [
            "img/products/Fruit_05_ThanhLongDo.JPG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 35000
            }
        ],
        "origin": "Bình Thuận",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 5–8°C. Tránh va đập làm dập quả.",
        "shortDesc": "Thanh long có vỏ đỏ hồng, ruột đỏ đẹp mắt, vị ngọt nhẹ và nhiều nước.",
        "description": "Thanh long tươi 100%, chứa nước, carbohydrate, chất xơ, vitamin C và các chất chống oxy hóa tự nhiên.",
        "usage": "Rửa sạch bên ngoài, bổ đôi và dùng muỗng lấy phần ruột. Có thể làm sinh tố hoặc nước ép."
    },
    {
        "id": "trai-cay-06",
        "name": "Xoài cát",
        "cat": "trai-cay",
        "image": "img/products/Fruit_06_XoaiCat.PNG",
        "images": [
            "img/products/Fruit_06_XoaiCat.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 40000
            }
        ],
        "origin": "Đồng Tháp",
        "expiry": "[cập nhật]",
        "storage": "Xoài xanh để nơi thoáng mát cho chín. Xoài chín bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 5–8°C.",
        "shortDesc": "Xoài có màu vàng đẹp, thịt mềm, thơm và vị ngọt tự nhiên. Phù hợp làm món tráng miệng.",
        "description": "Xoài tươi 100%, chứa carbohydrate, chất xơ, vitamin A, vitamin C và các chất chống oxy hóa tự nhiên.",
        "usage": "Rửa sạch, gọt vỏ, cắt miếng vừa ăn. Có thể dùng làm sinh tố, nước ép hoặc salad."
    },
    {
        "id": "trai-cay-07",
        "name": "Dưa hấu",
        "cat": "trai-cay",
        "image": "img/products/Fruit_07_DuaHau.PNG",
        "images": [
            "img/products/Fruit_07_DuaHau.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 18000
            }
        ],
        "origin": "Long An",
        "expiry": "Theo bao bì",
        "storage": "Dưa nguyên quả bảo quản nơi thoáng mát. Sau khi cắt, bọc kín và để trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C.",
        "shortDesc": "Dưa hấu có ruột đỏ, mọng nước, vị ngọt mát. Phù hợp sử dụng trong những ngày nóng.",
        "description": "Dưa hấu tươi 100%, chứa nước, carbohydrate, vitamin C, vitamin A và lycopene tự nhiên.",
        "usage": "Rửa sạch vỏ trước khi cắt, bỏ hạt nếu cần. Có thể ăn trực tiếp hoặc làm nước ép."
    },
    {
        "id": "trai-cay-08",
        "name": "Ổi xanh",
        "cat": "trai-cay",
        "image": "img/products/Fruit_08_OiXanh.PNG",
        "images": [
            "img/products/Fruit_08_OiXanh.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 22000
            }
        ],
        "origin": "Tiền Giang",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 5–8°C. Tránh để quả bị dập.",
        "shortDesc": "Ổi có lớp vỏ xanh, thịt giòn, vị ngọt nhẹ và hương thơm tự nhiên. Thích hợp ăn tươi.",
        "description": "Ổi tươi 100%, chứa vitamin C, vitamin A, carbohydrate, chất xơ và nước.",
        "usage": "Rửa sạch, có thể gọt vỏ hoặc ăn cả vỏ. Cắt miếng vừa ăn hoặc chế biến thành nước ép."
    },
    {
        "id": "trai-cay-09",
        "name": "Dứa (Thơm)",
        "cat": "trai-cay",
        "image": "img/products/Fruit_09_Thom.JPG",
        "images": [
            "img/products/Fruit_09_Thom.JPG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 20000
            }
        ],
        "origin": "Hậu Giang",
        "expiry": "Theo bao bì",
        "storage": "Dứa nguyên quả bảo quản nơi thoáng mát. Dứa đã gọt vỏ cần đậy kín và bảo quản trong ngăn mát tủ lạnh.",
        "shortDesc": "Dứa có hương thơm đặc trưng, vị chua ngọt hài hòa và nhiều nước. Phù hợp ăn trực tiếp hoặc chế biến món ăn.",
        "description": "Dứa tươi 100%, chứa vitamin C, carbohydrate, chất xơ, nước và enzyme bromelain tự nhiên.",
        "usage": "Gọt bỏ vỏ và mắt dứa, bỏ phần lõi cứng nếu cần. Cắt miếng hoặc ép lấy nước."
    },
    {
        "id": "trai-cay-10",
        "name": "Đu đủ",
        "cat": "trai-cay",
        "image": "img/products/Fruit_10_DuDu.JPG",
        "images": [
            "img/products/Fruit_10_DuDu.JPG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 28000
            }
        ],
        "origin": "Đồng Nai",
        "expiry": "Theo bao bì",
        "storage": "Đu đủ xanh để nơi thoáng mát cho chín. Đu đủ chín bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 4–8°C.",
        "shortDesc": "Đu đủ chín có thịt màu cam, mềm, vị ngọt dịu và hương thơm tự nhiên.",
        "description": "Đu đủ tươi 100%, chứa vitamin A, vitamin C, carbohydrate, chất xơ và enzyme papain tự nhiên.",
        "usage": "Rửa sạch, gọt vỏ, bỏ hạt và cắt thành miếng vừa ăn. Có thể làm sinh tố hoặc salad trái cây."
    },
    {
        "id": "trai-cay-11",
        "name": "Dâu tây",
        "cat": "trai-cay",
        "image": "img/products/Fruit_11_DauTay.PNG",
        "images": [
            "img/products/Fruit_11_DauTay.PNG"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 120000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–4°C. Chỉ rửa trước khi sử dụng để giữ độ tươi lâu hơn.",
        "shortDesc": "Dâu tây có màu đỏ tươi, quả mọng nước, vị chua ngọt nhẹ và hương thơm đặc trưng.",
        "description": "Dâu tây tươi 100%, chứa vitamin C, carbohydrate, chất xơ, nước và các chất chống oxy hóa tự nhiên.",
        "usage": "Rửa nhẹ dưới vòi nước, để ráo rồi bỏ cuống. Có thể ăn trực tiếp, làm sinh tố hoặc trang trí bánh."
    },
    {
        "id": "trai-cay-12",
        "name": "Bơ sáp",
        "cat": "trai-cay",
        "image": "img/products/bosaphuuco.jpeg",
        "images": [
            "img/products/bosaphuuco.jpeg"
        ],
        "tags": [
            "Trái cây"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 50000
            }
        ],
        "origin": "Đắk Lắk",
        "expiry": "Theo bao bì",
        "storage": "Bơ xanh để nơi thoáng mát cho chín. Bơ chín bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 4–8°C.",
        "shortDesc": "Bơ có phần thịt màu vàng xanh, mềm dẻo, vị béo nhẹ và hương thơm tự nhiên.",
        "description": "Bơ tươi 100%, chứa chất béo không bão hòa, vitamin E, vitamin K, carbohydrate và chất xơ.",
        "usage": "Rửa sạch vỏ, bổ đôi, bỏ hạt và lấy phần thịt để ăn trực tiếp. Có thể làm sinh tố hoặc salad."
    },
    {
        "id": "rau-cu-tuoi-03",
        "name": "Cà chua",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_03_CaChua.PNG",
        "images": [
            "img/products/Vegetables_03_CaChua.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 30000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Cà chua chưa chín nên để nơi thoáng mát. Cà chua chín có thể bảo quản trong ngăn mát tủ lạnh.",
        "shortDesc": "Cà chua có màu đỏ tươi, mọng nước, vị chua ngọt tự nhiên. Thích hợp ăn sống hoặc chế biến món ăn.",
        "description": "Cà chua tươi 100%, chứa nước, vitamin C, vitamin A, kali, chất xơ và lycopene.",
        "usage": "Rửa sạch, bỏ cuống và cắt lát. Có thể làm salad, nấu canh, xào hoặc ép nước."
    },
    {
        "id": "rau-cu-tuoi-04",
        "name": "Bông cải xanh",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_04_BongCai.JPG",
        "images": [
            "img/products/Vegetables_04_BongCai.JPG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 45000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C. Để trong túi bảo quản rau củ, tránh rửa trước khi cất.",
        "shortDesc": "Bông cải có màu xanh đậm, bông chắc, tươi và giòn. Là loại rau phù hợp cho chế độ ăn đa dạng.",
        "description": "Bông cải xanh tươi 100%, chứa vitamin C, vitamin K, folate, chất xơ và các hợp chất thực vật tự nhiên.",
        "usage": "Rửa sạch, cắt thành từng nhánh nhỏ. Có thể luộc, hấp, xào hoặc nấu súp."
    },
    {
        "id": "rau-cu-tuoi-05",
        "name": "Rau muống",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_05_RauMuong.JPG",
        "images": [
            "img/products/Vegetables_05_RauMuong.JPG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1 bó",
                "price": 18000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bọc rau bằng túi bảo quản hoặc khăn giấy sạch, để trong ngăn mát tủ lạnh và sử dụng sớm.",
        "shortDesc": "Rau muống có thân xanh, lá tươi, giòn và vị thanh nhẹ. Thường được sử dụng trong các bữa ăn gia đình.",
        "description": "Rau muống tươi 100%, chứa vitamin A, vitamin C, vitamin K, chất xơ, folate và khoáng chất.",
        "usage": "Nhặt bỏ lá úa, rửa sạch nhiều lần và để ráo. Có thể luộc, xào tỏi hoặc nấu canh."
    },
    {
        "id": "rau-cu-tuoi-06",
        "name": "Dưa leo",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_06_DuaLeo.JPG",
        "images": [
            "img/products/Vegetables_06_DuaLeo.JPG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 20000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 8–10°C, tránh để quá lạnh gây giảm chất lượng.",
        "shortDesc": "Dưa leo có vỏ xanh, ruột mọng nước, vị thanh mát và giòn. Phù hợp ăn sống hoặc chế biến món ăn.",
        "description": "Dưa leo tươi 100%, chứa nước, vitamin K, vitamin C, kali và một lượng nhỏ chất xơ.",
        "usage": "Rửa sạch, cắt bỏ hai đầu và thái lát. Có thể ăn trực tiếp, làm salad hoặc nước ép."
    },
    {
        "id": "rau-cu-tuoi-07",
        "name": "Bắp cải trắng",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_07_BapCai.PNG",
        "images": [
            "img/products/Vegetables_07_BapCai.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 20000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C. Nên giữ nguyên bắp và chỉ cắt khi sử dụng.",
        "shortDesc": "Bắp cải có phần lá cuộn chặt, màu xanh nhạt hoặc trắng, vị ngọt tự nhiên và giòn.",
        "description": "Bắp cải tươi 100%, chứa vitamin C, vitamin K, folate, chất xơ và carbohydrate.",
        "usage": "Bóc bỏ lá già, rửa sạch và thái nhỏ. Có thể luộc, xào, nấu canh hoặc làm salad."
    },
    {
        "id": "rau-cu-tuoi-08",
        "name": "Bí đỏ",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_08_BiDo.JPG",
        "images": [
            "img/products/Vegetables_08_BiDo.JPG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 25000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bí nguyên quả để nơi khô ráo, thoáng mát. Bí đã cắt cần bọc kín và bảo quản trong ngăn mát tủ lạnh.",
        "shortDesc": "Bí đỏ có thịt màu vàng cam, vị ngọt bùi tự nhiên, thích hợp chế biến món ăn gia đình.",
        "description": "Bí đỏ tươi 100%, chứa beta-carotene, vitamin A, vitamin C, kali, carbohydrate và chất xơ.",
        "usage": "Gọt vỏ, bỏ hạt, rửa sạch và cắt miếng. Có thể nấu canh, nấu cháo, hấp hoặc làm súp."
    },
    {
        "id": "rau-cu-tuoi-09",
        "name": "Củ cải trắng",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_09_CuCai.PNG",
        "images": [
            "img/products/Vegetables_09_CuCai.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 18000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Cắt bỏ phần lá nếu có, cho củ vào túi bảo quản và để trong ngăn mát tủ lạnh ở nhiệt độ 2–5°C.",
        "shortDesc": "Củ cải có màu trắng, thân củ chắc, vị ngọt nhẹ và mọng nước. Phù hợp nấu canh và chế biến món ăn.",
        "description": "Củ cải trắng tươi 100%, chứa nước, vitamin C, folate, kali và chất xơ.",
        "usage": "Rửa sạch, gọt vỏ và cắt khúc. Có thể nấu canh, hầm, muối chua hoặc xào."
    },
    {
        "id": "rau-cu-tuoi-10",
        "name": "Hành tây",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_10_HanhTay.PNG",
        "images": [
            "img/products/Vegetables_10_HanhTay.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 25000
            }
        ],
        "origin": "Đà Lạt",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Hành đã cắt cần bọc kín và bảo quản trong ngăn mát tủ lạnh.",
        "shortDesc": "Hành tây có lớp vỏ khô, phần ruột trắng hoặc vàng nhạt, vị hăng nhẹ và ngọt khi nấu chín.",
        "description": "Hành tây tươi 100%, chứa carbohydrate, vitamin C, vitamin B6, chất xơ và các hợp chất lưu huỳnh tự nhiên.",
        "usage": "Bóc vỏ, rửa sạch và thái lát hoặc thái hạt lựu. Dùng để xào, nấu súp, làm salad hoặc chế biến món ăn."
    },
    {
        "id": "rau-cu-tuoi-11",
        "name": "Rau cải thìa",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_11_CaiThia.PNG",
        "images": [
            "img/products/Vegetables_11_CaiThia.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 25000
            }
        ],
        "origin": "Việt Nam",
        "expiry": "Theo bao bì",
        "storage": "Bọc trong túi bảo quản rau củ và để ở ngăn mát tủ lạnh. Nên sử dụng khi rau còn tươi.",
        "shortDesc": "Cải thìa có phần thân trắng xanh, lá xanh tươi, vị ngọt nhẹ và giòn. Phù hợp chế biến các món ăn thanh đạm.",
        "description": "Cải thìa tươi 100%, chứa vitamin A, vitamin C, vitamin K, canxi, folate và chất xơ.",
        "usage": "Tách từng bẹ, rửa sạch và để ráo. Có thể luộc, hấp, xào tỏi hoặc nấu canh."
    },
    {
        "id": "rau-cu-tuoi-12",
        "name": "Khoai lang",
        "cat": "rau-cu",
        "image": "img/products/Vegetables_12_KhoaiLang.PNG",
        "images": [
            "img/products/Vegetables_12_KhoaiLang.PNG"
        ],
        "tags": [
            "Rau củ"
        ],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 28000
            }
        ],
        "origin": "Đắk Lắk",
        "expiry": "Theo bao bì",
        "storage": "Để nơi khô ráo, thoáng mát, tránh ánh nắng và độ ẩm cao. Không nên bảo quản trong tủ lạnh khi khoai còn nguyên củ.",
        "shortDesc": "Khoai lang có củ chắc, vị ngọt bùi tự nhiên, thịt vàng hoặc tím tùy loại. Phù hợp làm món ăn chính hoặc ăn nhẹ.",
        "description": "Khoai lang tươi 100%, chứa tinh bột, carbohydrate, chất xơ, kali, vitamin C và beta-carotene tùy giống.",
        "usage": "Rửa sạch, có thể gọt vỏ hoặc giữ nguyên vỏ. Dùng để luộc, hấp, nướng hoặc chế biến thành súp."
    },
    {
        "id": "ngu-coc-va-hat-01",
        "name": "Gạo thơm ST25",
        "cat": "ngu-coc",
        "image": "img/products/Gao-thom-ST-25.jpg",
        "images": [
            "img/products/Gao-thom-ST-25.jpg"
        ],
        "tags": [],
        "featured": false,
        "discount": 0,
        "units": [
            {
                "id": "u1",
                "label": "1kg",
                "price": 32000
            }
        ],
        "origin": "Sóc Trăng",
        "expiry": "Theo bao bì",
        "storage": "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Đậy kín túi sau khi mở để tránh ẩm mốc và côn trùng.",
        "shortDesc": "Hạt gạo dài, trắng trong, khi nấu cho cơm dẻo mềm, thơm nhẹ và có vị ngọt tự nhiên. Phù hợp cho bữa cơm gia đình hằng ngày.",
        "description": "Gạo 100%, chứa carbohydrate, protein, một lượng nhỏ chất xơ và vitamin nhóm B.",
        "usage": "Vo gạo nhẹ tay 1–2 lần, nấu với tỷ lệ gạo và nước khoảng 1:1,2. Có thể dùng nấu cơm, cháo hoặc cơm chiên."
    },
   
   {
		"id": "ngu-coc-va-hat-02",
		"name": "Đậu phộng (lạc) nhân",
		"cat": "ngu-coc",
		"image": "img/products/dau-phong-nhan.jpg",
		"images": [
			"img/products/dau-phong-nhan.jpg"
		],
		"tags": [],
		"featured": false,
		"discount": 0,
		"units": [
			{
				"id": "u1",
				"label": "1kg",
				"price": 45000
			}
		],
		"origin": "Việt Nam",
		"expiry": "Theo bao bì",
		"storage": "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Đậy kín bao bì sau khi sử dụng để hạn chế ẩm mốc và côn trùng.",
		"shortDesc": "Đậu phộng nhân được làm sạch, hạt chắc, có vị béo bùi tự nhiên. Thích hợp dùng để rang, chế biến món ăn, làm sữa đậu phộng hoặc làm nguyên liệu cho các món bánh.",
		"description": "Đậu phộng chứa protein thực vật, chất béo không bão hòa, chất xơ, vitamin E và một số khoáng chất.",
		"usage": "Có thể rang chín, luộc, chế biến món ăn hoặc xay làm sữa đậu phộng. Nên kiểm tra và loại bỏ hạt có dấu hiệu ẩm mốc trước khi sử dụng."
	},
	{
		"id": "ngu-coc-va-hat-03",
		"name": "Đậu xanh",
		"cat": "ngu-coc",
		"image": "img/products/dau-xanh.jpg",
		"images": [
			"img/products/dau-xanh.jpg"
		],
		"tags": [],
		"featured": false,
		"discount": 0,
		"units": [
			{
				"id": "u1",
				"label": "1kg",
				"price": 45000
			}
		],
		"origin": "Việt Nam",
		"expiry": "Theo bao bì",
		"storage": "Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp. Đậy kín bao bì sau khi sử dụng để hạn chế ẩm mốc và côn trùng.",
		"shortDesc": "Đậu xanh có hạt chắc, màu xanh tự nhiên, vị bùi thơm. Thích hợp dùng để nấu chè, nấu cháo, làm xôi, chế biến sữa đậu xanh và các món bánh.",
		"description": "Đậu xanh cung cấp protein thực vật, chất xơ, carbohydrate, vitamin và một số khoáng chất, góp phần đa dạng hóa khẩu phần ăn hằng ngày.",
		"usage": "Có thể ngâm và nấu chè, nấu cháo, làm xôi, chế biến sữa đậu xanh hoặc sử dụng làm nguyên liệu cho các món bánh. Nên kiểm tra và loại bỏ hạt có dấu hiệu ẩm mốc trước khi sử dụng."
	},
	{
		"id": "ngu-coc-va-hat-04",
		"name": "Hạnh nhân nguyên hạt",
		"cat": "ngu-coc",
		"image": "img/products/hanh-nhan-nguyen-hat.jpg",
		"images": [
			"img/products/hanh-nhan-nguyen-hat.jpg"
		],
		"tags": [],
		"featured": false,
		"discount": 0,
		"units": [
			{
				"id": "u1",
				"label": "1kg",
				"price": 250000
			}
		],
		"origin": "Theo thông tin trên bao bì",
		"expiry": "Theo bao bì",
		"storage": "Bảo quản trong hộp kín hoặc túi có khóa kéo, đặt ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm cao. Đậy kín sau mỗi lần sử dụng để giữ chất lượng hạt.",
		"shortDesc": "Hạnh nhân nguyên hạt có vị béo bùi tự nhiên, kết cấu giòn và hương thơm đặc trưng. Phù hợp dùng làm món ăn nhẹ, kết hợp với ngũ cốc, sữa chua hoặc chế biến các món bánh.",
		"description": "Hạnh nhân cung cấp protein thực vật, chất béo không bão hòa, chất xơ, vitamin E và một số khoáng chất như magie.",
		"usage": "Có thể sử dụng trực tiếp, rang nhẹ, kết hợp với sữa chua, ngũ cốc, salad hoặc dùng làm nguyên liệu chế biến bánh và sữa hạnh nhân. Kiểm tra chất lượng hạt trước khi sử dụng."
	},
	{
		"id": "ngu-coc-va-hat-05",
		"name": "Hạt bí xanh tách vỏ",
		"cat": "ngu-coc",
		"image": "img/products/hat-bi-xanh-tach-vo.jpg",
		"images": [
			"img/products/hat-bi-xanh-tach-vo.jpg"
		],
		"tags": [],
		"featured": false,
		"discount": 0,
		"units": [
			{
				"id": "u1",
				"label": "1kg",
				"price": 180000
			}
		],
		"origin": "Theo thông tin trên bao bì",
		"expiry": "Theo bao bì",
		"storage": "Bảo quản trong hộp kín hoặc túi có khóa kéo, đặt ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm cao. Đậy kín bao bì sau mỗi lần sử dụng để hạn chế hạt bị ẩm.",
		"shortDesc": "Hạt bí xanh tách vỏ có màu xanh tự nhiên, vị bùi béo và kết cấu giòn nhẹ. Sản phẩm phù hợp dùng làm món ăn nhẹ, kết hợp với ngũ cốc, salad hoặc chế biến các món bánh.",
		"description": "Hạt bí xanh cung cấp protein thực vật, chất béo không bão hòa, chất xơ và một số khoáng chất như magie, kẽm và sắt.",
		"usage": "Có thể sử dụng trực tiếp nếu sản phẩm đã được chế biến phù hợp, rang nhẹ hoặc kết hợp với salad, sữa chua, ngũ cốc và các món bánh. Kiểm tra thông tin hướng dẫn sử dụng trên bao bì trước khi dùng."
	},
	{
	    "id": "ngu-coc-va-hat-06",
	    "name": "Hạt chia Peru",
	    "cat": "ngu-coc",
	    "image": "img/products/hat-chia-peru.jpg",
	    "images": [
	        "img/products/hat-chia-peru.jpg"
	    ],
	    "tags": [],
	    "featured": false,
	    "discount": 0,
	    "units": [
	        {
	            "id": "u1",
	            "label": "1kg",
	            "price": 220000
	        }
	    ],
	    "origin": "Peru",
	    "expiry": "Theo bao bì",
	    "storage": "Bảo quản trong hộp kín hoặc túi có khóa kéo, đặt ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm. Đậy kín bao bì sau mỗi lần sử dụng.",
	    "shortDesc": "Hạt chia Peru có kích thước nhỏ, màu sắc tự nhiên, giàu chất xơ và có khả năng hấp thụ nước tạo thành lớp gel đặc trưng. Phù hợp để kết hợp với sữa chua, sinh tố, nước uống và các món ăn hằng ngày.",
	    "description": "Hạt chia cung cấp chất xơ, protein thực vật, axit béo omega-3 và một số khoáng chất như canxi, magie và phốt pho.",
	    "usage": "Có thể ngâm hạt chia với nước khoảng 15–20 phút trước khi sử dụng, sau đó kết hợp với nước ép, sinh tố, sữa chua hoặc yến mạch. Không nên ăn hạt khô với lượng lớn; cần sử dụng cùng đủ chất lỏng."
	}

];
