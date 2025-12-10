// Generador de nombres de usuario con botón
// Se ejecuta cuando el usuario hace clic en el botón
document.getElementById("btnIniciar").addEventListener("click", function () {

    // Datos en el prompt
    let nombre = prompt("🚀 ¡Bienvenido al Generador de Nombres de Usuario!\n\nPor favor, ingresa tu nombre:");
    let apellido = prompt("Ahora ingresa tu apellido:");

    // Verificacion que no hayan espacios vacios
    nombre = nombre ? nombre.trim() : "";
    apellido = apellido ? apellido.trim() : "";

    if (nombre === "" || apellido === "") {
        console.log("❌ Debes ingresar tanto el nombre como el apellido correctamente para generar el nombre de usuario.");
        console.log("Por favor, vuelve a intentarlo.");
        
        // Alerta para continuar
        alert("Debes ingresar tu nombre y apellido para continuar.");
        
        return; // No se genera nombre de usuario
    }

    // Elegimos las letras segun intrucciones
    let inicialNombre = nombre.trim().slice(0, 1).toLowerCase();        // Primera letra del nombre
    let primerasTresApellido = apellido.trim().slice(0, 3).toLowerCase(); // Primeras 3 letras del apellido

    //  Buscamos numero aleatorio
    let numeroAleatorio = Math.floor(Math.random() * 90) + 10;

    // Juntamos los datos para obtener el nombre de usuario usando +
    let nombreUsuario = inicialNombre + primerasTresApellido + numeroAleatorio;

    // Mostrar resultado
    console.log("✅ ¡Nombre de usuario generado con éxito!");
    console.log("Tu nuevo nombre de usuario es: " + nombreUsuario);

    // Ventana para ver el nombre de usuario 
    document.getElementById("usuarioGenerado").textContent = nombreUsuario;
    const modal = new bootstrap.Modal(document.getElementById("modalResultado"));
    modal.show();

});