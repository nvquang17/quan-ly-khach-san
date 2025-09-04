let list = document.querySelector('.slider-r .slider-r__theme');
let items = document.querySelectorAll('.slider-r .slider-r__theme .theme__img');
let dots = document.querySelectorAll('.slider-r .dots li');
let prev = document.getElementById('prev');
let next = document.getElementById('next');

let active = 0;
let lengthItems = items.length - 1;


next.onclick = function(){
    if(active + 1 > lengthItems) {
        active = 0;
    } else {
        active += 1;
    }
    reloadSlider();
}

prev.onclick = function(){
    if(active - 1 < 0) {
        active = lengthItems;
    } else {
        active -= 1;
    }
    reloadSlider();
}

let refreshSlider = setInterval(() => {next.click()}, 3000);

function reloadSlider() {
    let checkLeft = items[active].offsetLeft;
    list.style.left = -checkLeft + 'px';

    let lastActiveDot = document.querySelector('.dots .active');
    lastActiveDot.classList.remove('active');
    dots[active].classList.add('active');
    clearInterval(refreshSlider);
    refreshSlider = setInterval(() => {next.click()}, 3000);
}

dots.forEach((li, key) => {
    li.addEventListener('click', function(){
        active = key;
        reloadSlider();
    })
})


 
function checkEmail() { 
    var email = document.querySelector('.contact-form__input-text'); 
    var filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/; 
    if(email.value == ""){
        alert('Hãy nhập email!');
            email.focus;
            return false;
    }
    if (!filter.test(email.value)) { 
             alert('Địa chỉ email không hợp lệ!');
             email.focus; 
             return false; 
    }
    else{ 
             alert('Gửi đi thành công'); 
    } 
} 
