<!DOCTYPE html>
<html>
<head>
    <title>Pendaftaran Siswa Baru | SMK Coding</title>
</head>
<body>
    <h1>Pendaftaran Siswa Baru</h1>
    <h3>SMK Coding</h3>

    <nav>
        <a href="form-daftar.php">Daftar Baru</a> |
        <a href="list-siswa.php">Pendaftar</a>
    </nav>

    <br>

    <?php if (isset($_GET['status'])): ?>
        <p>
            <?php
                if ($_GET['status'] == 'sukses') {
                    echo "Pendaftaran siswa baru berhasil!";
                } else {
                    echo "Pendaftaran gagal!";
                }
            ?>
        </p>
    <?php endif; ?>
</body>
</html>
