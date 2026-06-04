$(document).ready(function(){

    let veces = 0;

    // 1. FUNCIÓN INTERRUPTOR (ACTIVAR / DESACTIVAR)
    $("#btn-activar").click(function () {
        $(".carta").toggleClass("activa");

        if ($(".carta").hasClass("activa")) {
            veces++;
            
            $(this).text("Desactivar Ira de Asura 🛡️");
            alert("⚡ Ira de Asura activado. El titán se llena de furia y poder.");
        } else {
            $(this).text("Activar Ira de Asura 🔥");
            alert("🛡️ Ira de Asura desactivada. El titán ha entrado en calma.");
        }
    });

    // 2. FUNCIÓN HOVER DE LA CARTA (RAREZA)
    $(".carta").hover(
        function() {
            $(".rareza").text("🐦‍🔥🐦‍🔥Rareza Epica activada🐦‍🔥🐦‍🔥");
        },
        function() {
            $(".rareza").text("triple rara");
        }
    );

    // 3. FUNCIÓN HOVER DEL BOTÓN INSPECCIONAR
    $("#btn-inspeccionar").hover(
        function() {
            $("#descripcion-efecto").text("👁️👁️ Revelado: ignora los efectos de control del enemigo");
        },
        function() {
            $("#descripcion-efecto").text("");
        }
    );

});