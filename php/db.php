<?php
/* =====================================================
   MODISCO EXPRESS — php/db.php
   Conexión a la base de datos MySQL (XAMPP)
   ===================================================== */

define('DB_HOST', 'localhost');
define('DB_USER', 'root');         // Usuario por defecto de XAMPP
define('DB_PASS', '');             // Contraseña vacía por defecto en XAMPP
define('DB_NAME', 'modisco_express');

function conectarDB() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['error' => 'Error de conexión: ' . $conn->connect_error]);
        exit;
    }
    $conn->set_charset('utf8');
    return $conn;
}
?>
