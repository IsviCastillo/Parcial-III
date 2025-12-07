import readline from 'readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let productos = [];

function ingresoProducto() {
    rl.question("Ingrese el nombre del producto:", (nom)=> {
        rl.question("Ingrese el precio del producto:", (prec)=>{
            rl.question("Ingrese la cantidad del producto seleccionado:", (cant)=>{

                let precio = parseFloat(prec);
                let cantidad = parseInt(cant);

                productos.push({nombre: nom, precio, cantidad})

                rl.question("Desea agregar otro producto? (s/n):", (respuesta)=>{
                    if(respuesta.toLocaleLowerCase() === 's'){
                        ingresoProducto();
                    }else{
                        calcularFactura();
                    }
                });
            });
        });
    });
}
function calcularFactura(){
    let subtotal = 0;

    productos.forEach(productos =>{
        subtotal += productos.precio * productos.cantidad;
    });
    let descuento = 0;

    if(subtotal > 1000){
        descuento = subtotal * 0.15;
    }else if(subtotal > 500){
        descuento = subtotal * 0.10;
    }

    let subtotalDescuento = subtotal - descuento;
    let iva = subtotalDescuento * 0.13;
    let totalPgar = subtotalDescuento + iva;

    console.log("\n:.Resumen de la compra realizada.:");

    productos.forEach(productos =>{
        console.log(`${productos.nombre} x ${productos.cantidad} = $${(productos.precio * productos.cantidad).toFixed(2)}`);
    });

    console.log("Subtotal: $"+ subtotal.toFixed(2));
    console.log("Descuento: $"+ descuento.toFixed(2));
    console.log("Subtotal con el descuento: $"+ subtotalDescuento.toFixed(2));
    console.log("IVA calculado: $"+ iva.toFixed(2));
    console.log("El total a pagar es de: $"+ totalPgar.toFixed(2));
    rl.close();
}
ingresoProducto();

