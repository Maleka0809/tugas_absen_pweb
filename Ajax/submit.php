<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $message = $_POST['message'] ?? '';

    // Contoh validasi sederhana
    if ($name && $email && $message) {
        echo "Terima kasih $name, pesanmu telah kami terima!";
    } else {
        echo "Harap isi semua kolom!";
    }
}
?>
