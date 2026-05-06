<?php
/* =====================================================
   MODISCO EXPRESS — php/pedido.php
   Guardar y obtener pedidos
   ===================================================== */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

session_start();
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];

// ── GET: Obtener pedidos del usuario ──────────────────
if ($method === 'GET') {
    $usuario_id = $_GET['usuario_id'] ?? ($_SESSION['user_id'] ?? null);

    if (!$usuario_id) {
        echo json_encode(['error' => 'No autenticado']);
        exit;
    }

    $conn = conectarDB();
    $stmt = $conn->prepare("
        SELECT p.id, p.numero, p.total, p.direccion, p.estado, p.metodo_pago, p.created_at,
               GROUP_CONCAT(pi.nombre, ' x', pi.cantidad SEPARATOR ', ') AS items_str,
               r.nombre AS restaurante
        FROM pedidos p
        LEFT JOIN pedido_items pi ON pi.pedido_id = p.id
        LEFT JOIN restaurantes r  ON r.id = p.restaurante_id
        WHERE p.usuario_id = ?
        GROUP BY p.id
        ORDER BY p.created_at DESC
    ");
    $stmt->bind_param("i", $usuario_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $pedidos = [];
    while ($row = $result->fetch_assoc()) {
        $pedidos[] = $row;
    }

    echo json_encode(['success' => true, 'pedidos' => $pedidos]);
    $stmt->close();
    $conn->close();
    exit;
}

// ── POST: Crear nuevo pedido ──────────────────────────
if ($method === 'POST') {
    $data       = json_decode(file_get_contents('php://input'), true);
    $usuario_id = $data['usuario_id']    ?? ($_SESSION['user_id'] ?? null);
    $rest_id    = $data['restaurante_id']?? null;
    $direccion  = $data['direccion']     ?? '';
    $metodo     = $data['metodo_pago']   ?? 'efectivo';
    $items      = $data['items']         ?? [];
    $total      = $data['total']         ?? 0;

    if (!$usuario_id || empty($items)) {
        echo json_encode(['error' => 'Datos incompletos']);
        exit;
    }

    $conn = conectarDB();
    $numero = rand(1000, 9999);

    // Insertar pedido
    $stmt = $conn->prepare("
        INSERT INTO pedidos (usuario_id, restaurante_id, numero, total, direccion, metodo_pago, estado)
        VALUES (?, ?, ?, ?, ?, ?, 'Preparando')
    ");
    $stmt->bind_param("iiidss", $usuario_id, $rest_id, $numero, $total, $direccion, $metodo);

    if (!$stmt->execute()) {
        echo json_encode(['error' => 'Error al crear pedido: ' . $conn->error]);
        $stmt->close(); $conn->close(); exit;
    }

    $pedido_id = $conn->insert_id;
    $stmt->close();

    // Insertar items
    foreach ($items as $item) {
        $stmt2 = $conn->prepare("
            INSERT INTO pedido_items (pedido_id, nombre, emoji, precio, cantidad)
            VALUES (?, ?, ?, ?, ?)
        ");
        $stmt2->bind_param("issdi", $pedido_id, $item['nombre'], $item['emoji'], $item['precio'], $item['cantidad']);
        $stmt2->execute();
        $stmt2->close();
    }

    echo json_encode([
        'success'   => true,
        'mensaje'   => '¡Pedido #' . $numero . ' confirmado!',
        'pedido_id' => $pedido_id,
        'numero'    => $numero,
    ]);

    $conn->close();
    exit;
}

echo json_encode(['error' => 'Método no soportado']);
?>
