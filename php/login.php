<?php
/* =====================================================
   MODISCO EXPRESS — php/login.php
   Maneja autenticación de usuarios
   ===================================================== */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

session_start();
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

// Obtener datos del body JSON
$data = json_decode(file_get_contents('php://input'), true);
$email    = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

// Validaciones básicas
if (empty($email) || empty($password)) {
    echo json_encode(['error' => 'Correo y contraseña son obligatorios']);
    exit;
}

$conn = conectarDB();

// Buscar usuario por email
$stmt = $conn->prepare("SELECT id, nombre, email, password, direccion FROM usuarios WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['error' => 'Correo o contraseña incorrectos']);
    $stmt->close();
    $conn->close();
    exit;
}

$user = $result->fetch_assoc();

// Verificar contraseña (con password_hash)
if (!password_verify($password, $user['password'])) {
    echo json_encode(['error' => 'Correo o contraseña incorrectos']);
    $stmt->close();
    $conn->close();
    exit;
}

// Crear sesión
$_SESSION['user_id']  = $user['id'];
$_SESSION['nombre']   = $user['nombre'];
$_SESSION['email']    = $user['email'];

echo json_encode([
    'success'   => true,
    'mensaje'   => 'Bienvenido, ' . $user['nombre'],
    'usuario'   => [
        'id'        => $user['id'],
        'nombre'    => $user['nombre'],
        'email'     => $user['email'],
        'direccion' => $user['direccion'],
    ]
]);

$stmt->close();
$conn->close();
?>
