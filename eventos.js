const div = document.querySelector('div');

div.addEventListener('click', () => {
    alert('¡Hola! Soy el div');
});

const boton = document.getElementById('btnSaludar');
boton.addEventListener('click', (event) => {
    event.stopPropagation(); 
    alert('¡Hola!');
});
