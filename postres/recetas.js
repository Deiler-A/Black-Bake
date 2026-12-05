
// Funcion para calcular las cantidades de los ingredientes
function calcularIngredientes(lista, campo, porcionesBase) {

    let porciones = Number(document.getElementById(campo).value);

    if (porciones < 1 || porciones > 30 || isNaN(porciones)) {
        return;
    }

    let ingredientes = document.querySelectorAll("#" + lista + " .cantidad");

    ingredientes.forEach(function(ingrediente) {

        let cantidadOriginal = Number(ingrediente.dataset.cantidad);

        let unidad = ingrediente.dataset.unidad;

        let nuevaCantidad = cantidadOriginal * porciones / porcionesBase;

        nuevaCantidad = Number(nuevaCantidad.toFixed(2));

        ingrediente.textContent = nuevaCantidad + " " + unidad;

    });

}
