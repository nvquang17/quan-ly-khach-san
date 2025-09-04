var imgItem = document.querySelectorAll('.detail-img__item');
var imgMain = document.querySelector('.img__main');

for (var i = 0; i < imgItem.length; i++) {
    imgItem[i].addEventListener('mouseover', function(event) {
        imgMain.src = event.target.src;
        event.target.classList.add('img__item'); // Thêm lớp img__item khi mouseover
    });

    imgItem[i].addEventListener('mouseout', function(event) {
        event.target.classList.remove('img__item'); // Xóa lớp img__item khi mouseout
    });
}
