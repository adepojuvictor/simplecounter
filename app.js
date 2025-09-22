const num = document.querySelector('#num');
const plusbtn = document.querySelector('#plus-btn');
const minusbtn = document.querySelector('#minus-btn');
const resetbtn = document.querySelector('#reset-btn');

resetbtn.addEventListener('click',()=>{
   num.innerText = 0;
})

plusbtn.addEventListener('click',()=>{
   num.innerText = Number(num.innerText) + 1;
})

minusbtn.addEventListener('click',()=>{
   num.innerText = Number(num.innerText) - 1;
   preventBack()
})


function preventBack(){
    if( Number(num.innerText)<=0){
        return num.innerText = 0;
    }
}

