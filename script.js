const menuBtn = document.getElementById('menu');
const options = document.querySelector('.options');
menuBtn.addEventListener('mouseenter', () => {
    options.style.display = 'inline'; 
})

menuBtn.addEventListener('mouseleave',() =>{
    options.style.visibility = 'none';
})

options.addEventListener('mouseenter', () =>{
    options.style.display = 'inline'; 
})

options.addEventListener('mouseleave', () =>{
    options.style.display = 'none'; 
})