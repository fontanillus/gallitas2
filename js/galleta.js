const mensajes = [
    "Si tú sabes lo que vales, ve y consigue lo que mereces.<br><em>Rocky Balboa</em>.", //0
    "Por muy alta que sea una montaña, siempre hay un camino hacia la cima.<br><em>Anónimo</em>.", //1
    "El triunfo verdadero del hombre surge de las cenizas del error.<br><em>Pablo Neruda</em>.",  //2
    "Lo único imposible es aquello que no intentas.<br><em>Anónimo</em>.",  //3
    "El 80% del éxito se basa simplemente en insistir.<br><em>Woody Allen</em>.", //4
    "Nunca pares, nunca te conformes, hasta que lo bueno sea mejor y lo mejor excelente.<br><em>Anónimo</em>.", //5
    "Cuanto más hacemos, más podemos hacer.<br><em>William Hazlitt</em>.", //6
    "Da siempre lo mejor que tienes. Lo que plantes ahora, lo cosecharás más tarde.<br><em>Og Mandino</em>.", //7
    "La tragedia no es no alcanzar tus objetivos, la tragedia es no tener objetivos que alcanzar.<br><em>Benjamin Mays</em>.", //8

] /* esto es un array simple*/


const MENSAJE = document.getElementById("mensaje");
const GALLETA = document.getElementById("galleta");
const BOTON_MENSAJE = document.getElementById("boton-mensaje");

function mostrarMensaje() {
    const num_mensajes = mensajes.length;
    const numRandom = Math.floor(Math.random() * num_mensajes);

    console.log("Número de mensajes:", num_mensajes);
    console.log("Índice seleccionado:", numRandom);
    console.table(mensajes);

    MENSAJE.innerHTML = mensajes[numRandom];
    GALLETA.src = "./img/abierta.png";
    GALLETA.className = "mt-3 block w-28 sm:w-40 md:w-48 lg:w-56 galleta-abierta";
    BOTON_MENSAJE.disabled = true;
    
}

function recargar() {
    location.reload();
}