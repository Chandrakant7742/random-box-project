const box1=document.getElementById('box1');
const box2=document.getElementById('box2');
const box3=document.getElementById('box3');

function randomColor() {
   const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function randomNumber() {
    return Math.floor(Math.random() * 100);
}   

box1.addEventListener('click', () => {
    box1.style.backgroundColor = randomColor();
    box1.textContent = randomNumber();
});

box2.addEventListener('click', () => {
    box2.style.backgroundColor = randomColor();
    box2.textContent = randomNumber();
});

box3.addEventListener('click', () => {
    box3.style.backgroundColor = randomColor();
    box3.textContent = randomNumber();
});     
