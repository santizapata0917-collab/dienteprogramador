function showRegister() {
    document.getElementById('section-login').classList.add('hidden');
    document.getElementById('section-register').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('section-register').classList.add('hidden');
    document.getElementById('section-login').classList.remove('hidden');
}


function register() {
    const user = document.getElementById('regUser').Regex;
    const pass = document.getElementById('regPass').value;

    if (!user || !pass) {
        alert("Por favor rellene todos los campos.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem('alquipc_users')) || [];
    
    if (usuarios.find(u => u.user === user)) {
        alert("Este usuario ya existe.");
        return;
    }

    usuarios.push({ user, pass });
    localStorage.setItem('alquipc_users', JSON.stringify(usuarios));
    alert("Usuario registrado con éxito.");
    showLogin();
}

function login() {
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;
    let usuarios = JSON.parse(localStorage.getItem('alquipc_users')) || [];

    const validUser = usuarios.find(u => u.user === user && u.pass === pass);

    if (validUser) {
        document.getElementById('section-login').classList.add('hidden');
        document.getElementById('section-app').classList.remove('hidden');
        document.getElementById('userNameDisplay').innerText = user;
    } else {
        alert("Credenciales incorrectas.");
    }
}

function logout() {
    location.reload();
}


function generarFactura() {
    const cant = parseInt(document.getElementById('cantidadEquipos').value);
    const diasInic = parseInt(document.getElementById('diasIniciales').value);
    const diasAdic = parseInt(document.getElementById('diasAdicionales').value);
    const tipo = document.getElementById('tipoAlquiler').value;
    const VALOR_DIA = 35000;

    if (cant < 2) {
        alert("El número mínimo de equipos es 2.");
        return;
    }

    
    let totalBase = cant * diasInic * VALOR_DIA;

    
    let costoDiasAdicionales = cant * diasAdic * VALOR_DIA;
    let porcentajeDescuentoAdic = Math.min(diasAdic * 0.02, 0.10);
    let totalDiasAdicionales = costoDiasAdicionales * (1 - porcentajeDescuentoAdic);

    let subtotal = totalBase + totalDiasAdicionales;

   
    let ajuste = 0;
    let etiquetaAjuste = "Ninguno";

    if (tipo === "2") { 
        ajuste = subtotal * 0.05;
        etiquetaAjuste = "Incremento Domicilio (+5%)";
    } else if (tipo === "3") {
        ajuste = -(subtotal * 0.05);
        etiquetaAjuste = "Descuento Local (-5%)";
    }

    let totalFinal = subtotal + ajuste;
    const idCliente = "ID-" + Math.floor(Math.random() * 10000);

    
    document.getElementById('factura').classList.remove('hidden');
    document.getElementById('detalleFactura').innerHTML = `
        <p><strong>Factura Cliente:</strong> ${idCliente}</p>
        <p><strong>Equipos Alquilados:</strong> ${cant}</p>
        <p><strong>Días Iniciales:</strong> ${diasInic}</p>
        <p><strong>Días Adicionales:</strong> ${diasAdic}</p>
        <p><strong>Ajuste aplicado:</strong> ${etiquetaAjuste}</p>
        <hr>
        <p style="font-size: 1.2em; color: #e67e22;"><strong>TOTAL A PAGAR: $${totalFinal.toLocaleString()}</strong></p>
    `;
}