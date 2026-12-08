const button = document.getElementById('helloButton');
const intro = document.getElementById('introduction');

const sayThanks = function() {
    intro.textContent = "Hello, Thanks for visiting my website!";
}

button.addEventListener('click', sayThanks);