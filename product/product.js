let orderList = document.getElementById("order-list");
let order = document.querySelector('.order-current');
order.addEventListener('click', () => {
        order.classList.toggle('order-current-click');
        if (orderList.style.display === 'none' || orderList.style.display === '') {
            orderList.style.display = 'block'; // Hiển thị danh sách đơn hàng
        } else {
            orderList.style.display = 'none'; // Ẩn danh sách đơn hàng
        }
    });



