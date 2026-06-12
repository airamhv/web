
function menu(div,frm){
 
    contenedor=SeleccionarDiv(div);
    parametros={
        "frm":frm
    }
   
       $.ajax({
        type: "POST",
        url: "vistas.php",
        data: parametros,
       success: function (response) {
            contenedor.innerHTML=response
        }
    });
}
 
function SeleccionarDiv(div){
    switch(div){
case 1:
      contenedor=document.getElementById('contenido');
      break;
        case 2:
    contenedor=document.getElementById('Contenedor1');
  break;
  case 3:
    contenedor=document.getElementById('Contenedor2');
    break;
case 4:
    contenedor=document.getElementById('Contenedor3');
    break;
  }
return contenedor;
 
}
function Ejercicio1R(div,opcionBoton){
    contenedor=SeleccionarDiv(div);
    parametros={"opcionBoton":opcionBoton}

$.ajax({
    type: "POST",
    url: "Ejercicio1.php",
    data: parametros ,
    success: function (response) {
     contenedor.innerHTML=response
    }
});
}

function Ejercicio8R(div,opcionBoton){
    contenedor=SeleccionarDiv(div);
    
    txtNombre=document.getElementById('txtNombre').value;
    txtEmail=document.getElementById('txtEmail').value;
    parametros = {
        "txtNombre":txtNombre,
        "txtEmail":txtEmail
    };

$.ajax({
    type: "POST",
    url: "Ejercicio8.php",
    data: parametros ,
    success: function (response) {
     contenedor.innerHTML=response
    }
});
}

function Ejercicio2(div){

    texto = document.getElementById("txtBusqueda").value;

    $.ajax({
        type: "POST",
        url: "Ejercicio2.php",
        data: {
            txtBusqueda: texto
        },
        success: function(response){
            document.getElementById("Contenedor2").innerHTML = response;
        }
    });


}
function Ejercicio3R(div){

    contenedor = SeleccionarDiv(div);

    nombre = document.getElementById("txtNombre").value;
    edad = document.getElementById("txtEdad").value;

    parametros = {
        txtNombre: nombre,
        txtEdad: edad
    };

    $.ajax({
        type: "POST",
        url: "procesar.php",
        data: parametros,
        success: function(response){
            contenedor.innerHTML = response;
        }
    });

}
function editarUsuario(div,id){
    contenedor = SeleccionarDiv(div);
    parametros={ "id":id}
    
    $.ajax({
        type: "POST",
        url: "editarUsuarios.php",
        data: parametros,
        success: function(response){
            contenedor.innerHTML = response;
        }
    });


}