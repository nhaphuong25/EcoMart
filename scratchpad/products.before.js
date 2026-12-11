/* Dữ liệu sản phẩm eccomart.
   Mô tả viết theo kiểu trung tính: không khẳng định xuất xứ, chứng nhận, quy trình hay công dụng sức khoẻ.
   Những chỗ ghi [cập nhật] là thông tin cần bạn xác nhận trước khi đăng bán. */
window.ECCO_PRODUCTS = [
    {
        id: 'trung-ga-ta',
        name: 'Trứng gà ta thả vườn',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/trung-ga-ta.jpg',
        tags: ['Thả vườn'],
        units: [
            { label: 'Hộp 10 quả', price: '[cập nhật]' },
            { label: 'Hộp 30 quả', price: '[cập nhật]' }
        ],
        origin: '[cập nhật]',
        expiry: '[cập nhật]',
        storage: 'Ngăn mát tủ lạnh, dùng trong [cập nhật] ngày.',
        description: 'Trứng gà ta có kích thước nhỏ hơn trứng gà công nghiệp, vỏ thường dày và màu nâu. Là món quen thuộc trong bữa cơm gia đình.',
        usage: 'Luộc, chiên, kho hoặc đánh làm canh.'
    },
    {
        id: 'trung-vit',
        name: 'Trứng vịt',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/trung-vit.jpg',
        tags: [],
        units: [
            { label: 'Hộp 10 quả', price: '[cập nhật]' }
        ],
        origin: '[cập nhật]',
        expiry: '[cập nhật]',
        storage: 'Ngăn mát tủ lạnh, dùng trong [cập nhật] ngày.',
        description: 'Trứng vịt có kích thước lớn hơn trứng gà. Thường dùng để chiên, kho hoặc làm bánh.',
        usage: 'Nấu chín trước khi ăn. Chiên, kho hoặc làm bánh.'
    },
    {
        id: 'trung-vit-muoi',
        name: 'Trứng vịt muối',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/trung-vit-muoi.jpg',
        tags: [],
        units: [
            { label: 'Hộp 4 quả', price: '[cập nhật]' }
        ],
        origin: '[cập nhật]',
        expiry: '[cập nhật]',
        storage: 'Nơi khô ráo, thoáng mát. Sau khi mở hộp nên để ngăn mát.',
        description: 'Trứng vịt muối có vị mặn, thường ăn kèm cháo, cơm hoặc dùng làm nhân bánh.',
        usage: 'Luộc chín, bóc vỏ rồi ăn kèm cháo, cơm trắng hoặc rau luộc.'
    },
    {
        id: 'thit-ga-ta',
        name: 'Thịt gà ta thả vườn',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/thit-ga-ta.jpg',
        tags: ['Thả vườn'],
        units: [
            { label: 'Khay 500g', price: '[cập nhật]' },
            { label: 'Con nguyên, khoảng 1,5kg', price: '[cập nhật]' }
        ],
        origin: '[cập nhật]',
        expiry: '[cập nhật]',
        storage: 'Ngăn mát 0–4°C, dùng trong [cập nhật] ngày. Cấp đông nếu không dùng ngay.',
        description: 'Thịt gà ta thường được dùng cho các món luộc, hầm hoặc xào.',
        usage: 'Luộc, hầm thuốc bắc, xào sả ớt hoặc nướng.'
    },
    {
        id: 'thit-vit',
        name: 'Thịt vịt',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/thit-vit.jpg',
        tags: [],
        units: [
            { label: 'Khay 500g', price: '[cập nhật]' },
            { label: 'Con nguyên, khoảng 2kg', price: '[cập nhật]' }
        ],
        origin: '[cập nhật]',
        expiry: '[cập nhật]',
        storage: 'Ngăn mát 0–4°C, dùng trong [cập nhật] ngày. Cấp đông nếu không dùng ngay.',
        description: 'Thịt vịt thường dùng cho các món hầm, nấu canh chua hoặc quay.',
        usage: 'Luộc chấm gừng, hầm măng, nấu canh chua.'
    },
    {
        id: 'thit-bo-uc',
        name: 'Thịt bò Úc',
        category: 'Thịt, cá, trứng, hải sản',
        image: 'img/products/thit-bo-uc.jpg',
        tags: ['Nhập khẩu [cập nhật]'],
        units: [
            { label: 'Khay 500g', price: '[cập nhật]' },
            { label: 'Khay 1kg', price: '[cập nhật]' }
        ],
        origin: 'Úc [cập nhật đơn vị nhập khẩu]',
        expiry: '[cập nhật]',
        storage: 'Ngăn mát 0–4°C, dùng trong [cập nhật] ngày. Cấp đông nếu không dùng ngay.',
        description: 'Thịt bò thường dùng để áp chảo, nướng, xào hoặc nấu phở.',
        usage: 'Áp chảo, nướng, xào với hành tây hoặc nấu phở.'
    }
];
