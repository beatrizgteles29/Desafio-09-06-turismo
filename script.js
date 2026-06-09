$(document).ready(function(){

    // mostrar/ocultar 
    $("#toggleConteudo").click(function(){
        $(".conteudo").slideToggle();
    });

    // dark modeeee
    $("#modoEscuro").click(function(){
        $("body").toggleClass("dark-mode");
    });

    // contador aut.
    $("#contador").text($(".card-item").length);

    // pesquisa
    $("#pesquisa").keyup(function(){

        let valor = $(this).val().toLowerCase();

        $(".card-item").filter(function(){

            $(this).toggle(
                $(this).text().toLowerCase().indexOf(valor) > -1
            );

        });

    });

    // formulario de contato
    $("#formContato").submit(function(e){

        e.preventDefault();

        alert("Obrigado por entrar em contato conosco! Em breve retornaremos.");

    });

    // voltar ao topo tag #topo
    $(window).scroll(function(){

        if($(this).scrollTop() > 200){
            $("#topo").fadeIn();
        }else{
            $("#topo").fadeOut();
        }

    });

    $("#topo").click(function(){

        $("html, body").animate({
            scrollTop:0
        },800);

    });

    // fade in dos cards
    $(".card-item").hide().fadeIn(1500);

});