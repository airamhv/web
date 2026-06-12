<?php
include('conexion.php');
$nombre=$_POST['txtNombre'];
$correo=$_POST['txtEmail'];

$sql = "INSERT INTO usuarios (nombre,email) VALUES ('$nombre','$correo')";
if (mysqli_query($link, $sql)){
    echo "Registro guardado correctamente";
}
else {
    echo "Error: " . $sql . "<br>" . mysqli_error($link);
}
?>