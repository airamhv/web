<?php
$servidor='localhost:3306';
$usuario='root';
$bd='Proyecto';
$password='12345';
$link = mysqli_connect($servidor, $usuario, $password,$bd);
if (!$link) {
    die('No se pudo conectar: ' . mysqli_error());
}
echo 'Conexion Exitosa';
//mysqli_close($link);
?>