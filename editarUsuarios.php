 <?php
include('conexion.php');
$id=$_POST['id'];    
$sql="SELECT * FROM usuarios WHERE id='$id'";
$result=mysqli_query($link,$sql);
if(mysqli_num_rows($result)>0){
    $row=mysqli_fetch_assoc($result);
    $nombre=$row['nombre'];
    $email=$row['email'];}
 ?>
    

        <div class="col-md-6">

            <h3 class="text-center mb-4">
                Registro de Usuario
            </h3>

            <form id="frmUsuario">

                <!-- Nombre -->
                <div class="mb-3">
                    <label for="txtNombre" class="form-label">
                        Nombre
                    </label>

                    <input type="text"
                           class="form-control"
                           id="txtNombre"
                           name="txtNombre"
                           VALUES="<?php echo $nombre ?>"
                           placeholder="Ingrese su nombre"
                           required>
                </div>

                <!-- Email -->
                <div class="mb-3">
                    <label for="txtEmail" class="form-label">
                        Correo Electrónico
                    </label>

                    <input type="email"
                           class="form-control"
                           id="txtEmail"
                           name="txtEmail"
                            VALUES="<?php echo $email ?>"
                           placeholder="ejemplo@correo.com"
                           required>
                </div>

                <!-- Botón -->
                <div class="d-grid">
                    <button type="button"
                            class="btn btn-primary"
                            id="btnGuardar"
                            onclick="Ejercicio8R(2,<?php echo ?>)">

                        Guardar
                    </button>
                </div>

            </form>
<div id="Contenedor1">

</div>
        </div>