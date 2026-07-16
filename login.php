<?php
// ===========================================
// conexion.php
// Conexión a la base de datos UTURED
// ===========================================

// Datos del servidor
$host = "localhost";
$usuario = "root";
$password = "";
$basedatos = "utured";

// Crear conexión
$conexion = new mysqli($host, $usuario, $password, $basedatos);

// Verificar conexión
if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

// Establecer codificación UTF-8
$conexion->set_charset("utf8");
?>