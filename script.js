const increase = document.getElementById('increase');

const decrease = document.getElementById('decrease');

const reset = document.getElementById('reset');

let count = 0;

increase.addEventListener('click', function(){

    count++;

    countText.textContent = count;

});


decrease.addEventListener('click', function(){
     
    count--;

    countText.textContent = count;

});

reset.addEventListener('click', function(){

    count = 0;

    countText.textContent = count;

});