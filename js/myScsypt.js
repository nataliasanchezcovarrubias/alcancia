let saldoActual = 0;
let movimientos = [];

const datosGuardados = localStorage.getItem('datosDentro');
if (datosGuardados === null) {
    saldoActual = 0;
    movimientos = [];
    localStorage.setItem('datosDentro', JSON.stringify({
        saldo: saldoActual,
        movimientos: movimientos
    }));
} else {
    const datos = JSON.parse(datosGuardados);
    saldoActual = datos.saldo;
    movimientos = datos.movimientos;
}

function mostrarMovimientos() {
    const listaMovimientos = document.getElementById('listaMovimientos');
    listaMovimientos.innerHTML = '';
    
    movimientos.forEach(movimiento => {
        const elemento = document.createElement('div');
        elemento.textContent = `${movimiento.Accion}: $${movimiento.monto} - ${new Date(movimiento.fecha).toLocaleString()}`;
        listaMovimientos.appendChild(elemento);
    });
}

function ahorrar() {
    const monto = Number(document.getElementById('denominacion').value);
    saldoActual += monto;
    movimientos.push({
        Accion: "ahorro",
        monto: monto,
        fecha: new Date()
    });
    localStorage.setItem('datosDentro', JSON.stringify({
        saldo: saldoActual,
        movimientos: movimientos
    }));
    document.getElementById('saldo').textContent = '$' + saldoActual;
    mostrarMovimientos(); 
}

function retirar() {
    const monto = Number(document.getElementById('denominacion').value);
    if (monto > saldoActual) {
        alert('No tienes ese dinero ¿que vas a andar sacando?');
        return;
    }
    saldoActual -= monto;
    movimientos.push({
        Accion: "retiro",
        monto: monto,
        fecha: new Date()
    });
    localStorage.setItem('datosDentro', JSON.stringify({
        saldo: saldoActual,
        movimientos: movimientos
    }));
    document.getElementById('saldo').textContent = '$' + saldoActual;
    mostrarMovimientos(); 
} 


document.getElementById('btnAhorrar').addEventListener('click', ahorrar);
document.getElementById('btnRetirar').addEventListener('click', retirar);


document.getElementById('saldo').textContent = '$' + saldoActual;
mostrarMovimientos();