
document.addEventListener("DOMContentLoaded", function () {

    const botones = document.querySelectorAll(".listaCategorias button");
    const tarjetas = document.querySelectorAll(".tarjetaPostre");
    const buscador = document.getElementById("buscarPostre");

    let categoriaSeleccionada = "";

    function filtrarPostres() {

        const textoBusqueda = buscador.value.toLowerCase().trim();

        tarjetas.forEach(function (tarjeta) {

            const categorias = tarjeta.dataset.category.split(" ");
            const nombre = tarjeta.dataset.search.toLowerCase();

            const coincideCategoria =
                categoriaSeleccionada === "todos" ||
                categorias.includes(categoriaSeleccionada);

            const coincideBusqueda =
                nombre.includes(textoBusqueda);

            if (coincideCategoria && coincideBusqueda) {
                tarjeta.style.display = "block";
            } else {
                tarjeta.style.display = "none";
            }

        });
    }

    botones.forEach(function (boton) {

        boton.addEventListener("click", function () {

            categoriaSeleccionada = boton.dataset.category;

            filtrarPostres();

        });

    });

    buscador.addEventListener("input", filtrarPostres);

});
