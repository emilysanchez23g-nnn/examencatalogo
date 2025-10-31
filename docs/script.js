const productos = [
 {
 nombre: 'Lámpara de saturno"',
 descripcion: 'Lámpara de saturno con diseño moderno y elegante.',
 precio: 100.99,
 imagen: 'imagen1.webp'
 },
 {
 nombre: 'Telescopio"',
 descripcion: 'Telescopio con alta resolución y fácil manejo.',
 precio: 3899.99 ,
 imagen: 'imagen2.webp'
 },
 {
 nombre: 'Libro de Astronomía"',
 descripcion: 'Libro de Astronomía de James W. Hawking.',
 precio: 200.00,
 imagen: 'imagen3.webp'
 },
 {
 nombre: 'Libro de Agujeros Negros',
 descripcion: 'Libro sobre agujeros negros',
 precio: 200.00,
 imagen: 'imagen4.webp'
 }
];
const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}
function renderizarCatalogo() {
productos.forEach(producto => {
const tarjeta = crearTarjetaProducto(producto);
catalogo.appendChild(tarjeta);
});
}
window.onload = renderizarCatalogo;
