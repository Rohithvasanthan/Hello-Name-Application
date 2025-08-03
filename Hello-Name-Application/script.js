const btn = document.querySelector('button');
const spanele = document.getElementById('update');

btn.onclick = function(){
    const yourname = prompt("Enter your Name :");
    spanele.textContent = yourname;
}



