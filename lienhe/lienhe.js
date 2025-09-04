var textinput1 = document.getElementById('ti1');
var textinput2 = document.getElementById('ti2');
var textinput3 = document.getElementById('ti3');
var textarea = document.getElementById('ti4');
var textbutton = document.getElementById('ti5');
textbutton.onclick = function() {
    if(textinput1.value.trim() === '') {
        alert('Hãy nhập tên!');
        textinput1.focus;
        return false;
    }  
        var filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/; 
        if(textinput2.value == ""){
            alert('Hãy nhập email!');
                textinput2.focus;
                return false;
        }
        if (!filter.test(textinput2.value)) { 
                alert('Địa chỉ email không hợp lệ!');
                textinput2.focus; 
                return false; 
        }
        if(textinput3.value == ""){
            alert('Hãy nhập tiêu đề!');
            textinput3.focus; 
            return false; 
        }
        if(textarea.value == "") {
            alert('Hãy gửi đi thông điệp!');
            textarea.focus; 
            return false; 
        }
        else{ 
                alert('Gửi đi thành công'); 
        }    
};


