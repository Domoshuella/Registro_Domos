let idiomaActual = "es";

const traducciones = {
    es: {
        txt_registro: "Registro del Domo",
        txt_confirmacion: "Te va a llegar un correo electrónico para confirmar tu cuenta. Es solamente darle clic y listo, ¡nada más!",
        txt_nombre: "Nombre Completo",
        txt_correo: "Correo Electrónico",
        txt_telefono: "Número de Teléfono",
        txt_cumpleanos: "Día y Mes de Cumpleaños",
        txt_dia: "Día",
        txt_mes: "Mes",
        mes_1: "Enero", mes_2: "Febrero", mes_3: "Marzo", mes_4: "Abril",
        mes_5: "Mayo", mes_6: "Junio", mes_7: "Julio", mes_8: "Agosto",
        mes_9: "Septiembre", mes_10: "Octubre", mes_11: "Noviembre", mes_12: "Diciembre",
        txt_checkout: "Fecha de Check-out",
        txt_terminos: "¿Aceptas los términos y condiciones de estadía?",
        txt_leer_terminos: "📄 Leer términos y condiciones",
        txt_si: "Sí",
        txt_no: "No",
        txt_btn_siguiente: "Ingresar a Servicios",
        txt_servicios: "Servicios del Domo",
        txt_ayuda: "¿En qué podemos ayudarte hoy?",
        txt_btn_wp: "💬 Hablar por WhatsApp",
        txt_btn_web: "🌐 Visitar nuestra página web",
        txt_btn_google: "⭐ Déjanos tu opinión en Google",
        txt_btn_reset: "🔄 Registrar nueva estadía",
        txt_explora: "Explora los alrededores",
        act_1: "Parque Nacional Conguillio",
        act_2: "Termas de Malleco",
        act_3: "Corralco (Centro de ski)",
        act_4: "Laguna Blanca",
        act_5: "Laguna Icalma",
        act_6: "Volcán Lonquimay",
        act_7: "Volcán Llaima",
        placeholder_nombre: "Ej. Juan Pérez",
        alerta_campos: "Por favor, llena todos los campos.",
        alerta_correo: "Por favor, ingresa un correo válido que contenga un '@'.",
        alerta_terminos: "Debes aceptar los términos y condiciones para poder registrar tu estadía.",
        alerta_error_registro: "Hubo un error de conexión, intenta nuevamente.",
        msg_wp: "Hola Administración, soy {nombre}. Necesito hacer una consulta o pedido." // Modificado
    },
    en: {
        txt_registro: "Stay Registration",
        txt_confirmacion: "You will receive an email to confirm your account. Just click on it and you're done! Nothing else.",
        txt_nombre: "Full Name",
        txt_correo: "Email Address",
        txt_telefono: "Phone Number",
        txt_cumpleanos: "Day and Month of Birth",
        txt_dia: "Day",
        txt_mes: "Month",
        mes_1: "January", mes_2: "February", mes_3: "March", mes_4: "April",
        mes_5: "May", mes_6: "June", mes_7: "July", mes_8: "August",
        mes_9: "September", mes_10: "October", mes_11: "November", mes_12: "December",
        txt_checkout: "Check-out Date",
        txt_terminos: "Do you accept the terms and conditions of your stay?",
        txt_leer_terminos: "📄 Read terms and conditions",
        txt_si: "Yes",
        txt_no: "No",
        txt_btn_siguiente: "Enter Services",
        txt_servicios: "Dome Services",
        txt_ayuda: "How can we help you today?",
        txt_btn_wp: "💬 Contact via WhatsApp",
        txt_btn_web: "🌐 Visit our website",
        txt_btn_google: "⭐ Leave us a review on Google",
        txt_btn_reset: "🔄 Register new stay",
        txt_explora: "Explore the surroundings",
        act_1: "Conguillio National Park",
        act_2: "Malleco Hot Springs",
        act_3: "Corralco (Ski Center)",
        act_4: "Blanca Lagoon",
        act_5: "Icalma Lagoon",
        act_6: "Lonquimay Volcano",
        act_7: "Llaima Volcano",
        placeholder_nombre: "E.g. John Doe",
        alerta_campos: "Please fill out all fields.",
        alerta_correo: "Please enter a valid email address containing an '@'.", 
        alerta_terminos: "You must accept the terms and conditions to register your stay.",
        alerta_error_registro: "Connection error, try again.",
        msg_wp: "Hello Administration, I am {nombre}. I need to make an inquiry or request." // Modificado
    }
};

function cambiarIdioma() {
    idiomaActual = document.getElementById('selector_idioma').value;
    const textos = traducciones[idiomaActual];

    for (const id in textos) {
        const elemento = document.getElementById(id);
        if (elemento) {
            if (id === 'placeholder_nombre') {
                document.getElementById('nombre').placeholder = textos[id];
            } else {
                elemento.innerText = textos[id];
            }
        }
    }
    localStorage.setItem('domoshuella_idioma', idiomaActual);
}

function cambiarPaso(pasoActual, pasoSiguiente) {
    document.getElementById(pasoActual).classList.remove('active');
    document.getElementById(pasoSiguiente).classList.add('active');
}

function guardarHuesped() {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const dia = document.getElementById('cumple_dia').value;
    const mes = document.getElementById('cumple_mes').value;
    const checkout = document.getElementById('checkout').value; 
    const acepta_terminos = document.querySelector('input[name="terminos"]:checked').value;
    const errorCorreo = document.getElementById('error_correo');
    const errorGeneral = document.getElementById('error_general');
    const boton = document.getElementById('txt_btn_siguiente');

    errorCorreo.style.display = 'none';
    errorGeneral.style.display = 'none';

    if(!nombre || !email || !telefono || !dia || !mes || !checkout) {
        errorGeneral.innerText = traducciones[idiomaActual].alerta_campos;
        errorGeneral.style.display = 'block';
        return;
    }

    if (!email.includes('@')) {
        errorCorreo.innerText = traducciones[idiomaActual].alerta_correo;
        errorCorreo.style.display = 'block';
        return;
    }

    if(acepta_terminos === "No") {
        errorGeneral.innerText = traducciones[idiomaActual].alerta_terminos;
        errorGeneral.style.display = 'block';
        return;
    }

    const cumpleanosFinal = `2000-${mes}-${dia}`;
    const textoOriginal = boton.innerText;
    
    boton.disabled = true;
    boton.innerText = idiomaActual === 'es' ? 'Enviando registro...' : 'Sending registration...';
    
    const datosDelFormulario = new FormData();
    datosDelFormulario.append('fields[name]', nombre);
    datosDelFormulario.append('fields[email]', email);
    datosDelFormulario.append('fields[phone]', telefono);
    datosDelFormulario.append('fields[cumpleanos]', cumpleanosFinal); 
    datosDelFormulario.append('fields[check_out]', checkout); 
    
    const accionMailerLite = "https://assets.mailerlite.com/jsonp/2463652/forms/191023899141473331/subscribe";
    
    fetch(accionMailerLite, {
        method: 'POST',
        body: datosDelFormulario,
        mode: 'no-cors'
    }).then(() => {
        boton.disabled = false;
        boton.innerText = textoOriginal;
        localStorage.setItem('domoshuella_completado', 'true');
        localStorage.setItem('domoshuella_nombre', nombre);
        cambiarPaso('step1', 'step2');
    }).catch(error => {
        console.error('Error al enviar a MailerLite:', error);
        boton.disabled = false;
        boton.innerText = textoOriginal;
        errorGeneral.innerText = traducciones[idiomaActual].alerta_error_registro;
        errorGeneral.style.display = 'block';
    });
}

function contactarWhatsApp() {
    const nombre = localStorage.getItem('domoshuella_nombre') || document.getElementById('nombre').value;
    const miTelefonoAdmin = "+56992184090"; 
    
    let mensajeBase = traducciones[idiomaActual].msg_wp;
    mensajeBase = mensajeBase.replace("{nombre}", nombre); // Ya no se reemplaza {domo}
    
    const mensaje = encodeURIComponent(mensajeBase);
    window.open(`https://wa.me/${miTelefonoAdmin}?text=${mensaje}`);
}

window.onload = function() {
    const selectDia = document.getElementById('cumple_dia');
    for (let i = 1; i <= 31; i++) {
        let diaNum = i < 10 ? '0' + i : i.toString();
        let option = document.createElement('option');
        option.value = diaNum;
        option.textContent = diaNum;
        selectDia.appendChild(option);
    }

    const idiomaGuardado = localStorage.getItem('domoshuella_idioma');
    if (idiomaGuardado) {
        document.getElementById('selector_idioma').value = idiomaGuardado;
        cambiarIdioma();
    }

    if (localStorage.getItem('domoshuella_completado') === 'true') {
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.add('active');
    }
};

function reiniciarRegistro() {
    localStorage.removeItem('domoshuella_completado');
    localStorage.removeItem('domoshuella_nombre');
    // Borrado el removeItem del domo que ya no usamos

    document.getElementById('nombre').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telefono').value = '';
    document.getElementById('cumple_dia').value = ''; 
    document.getElementById('cumple_mes').value = ''; 
    document.getElementById('checkout').value = ''; 

    cambiarPaso('step2', 'step1');
}