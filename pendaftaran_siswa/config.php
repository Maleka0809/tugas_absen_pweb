<?php
$server = "localhost";
$user = "root";      // default XAMPP user
$password = "";      // default kosong di XAMPP
$database = "db_pendaftaran";

$conn = mysqli_connect($server, $user, $password, $database);

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}
?>
