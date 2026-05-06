<?php
/* =====================================================
   MODISCO EXPRESS — php/registro.php
   Registro de nuevos usuarios
   ===================================================== */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

session_start();
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

$data     = json_decode(file_get_contents('php://input'), true);
$nombre   = trim($data['nombre']   ?? '');
$email    = trim($data['email']    ?? '');
$password = $data['password']      ?? '';
$direccion= trim($data['direccion']?? '');

// Validaciones
if (empty($nombre) || empty($email) || empty($password)) {
    echo json_encode(['error' => 'Todos los campos son obligatorios']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['error' => 'Correo electrónico no válido']);
    exit;
}
if (strlen($password) < 6) {
    echo json_encode(['error' => 'La contraseña debe tener al menos 6 caracteres']);
    exit;
}

$conn = conectarDB();

// Verificar si el correo ya existe
$stmt = $conn->prepare("SELECT id FROM usuarios WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo json_encode(['error' => 'Ese correo ya está registrado']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Insertar nuevo usuario
$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $conn->prepare("INSERT INTO usuarios (nombre, email, password, direccion) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $nombre, $email, $hash, $direccion);

if ($stmt->execute()) {
    $id = $conn->insert_id;
    $_SESSION['user_id'] = $id;
    $_SESSION['nombre']  = $nombre;
    $_SESSION['email']   = $email;

    echo json_encode([
        'success' => true,
        'mensaje' => 'Registro exitoso. ¡Bienvenido, ' . $nombre . '!',
        'usuario' => [
            'id'        => $id,
            'nombre'    => $nombre,
            'email'     => $email,
            'direccion' => $direccion,
        ]
    ]);
} else {
    echo json_encode(['error' => 'Error al registrar: ' . $conn->error]);
}

$stmt->close();
$conn->close();
?>
