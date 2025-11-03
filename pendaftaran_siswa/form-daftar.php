<?php include("config.php"); ?>

<!DOCTYPE html>
<html>
<head>
    <title>Formulir Pendaftaran | SMK Coding</title>
</head>
<body>
    <h3>Formulir Pendaftaran Siswa Baru</h3>

    <form action="proses-daftar.php" method="POST">
        <p>
            <label>Nama: </label>
            <input type="text" name="nama" required>
        </p>
        <p>
            <label>Alamat: </label>
            <textarea name="alamat" required></textarea>
        </p>
        <p>
            <label>Jenis Kelamin: </label>
            <label><input type="radio" name="jenis_kelamin" value="Laki-laki" required> Laki-laki</label>
            <label><input type="radio" name="jenis_kelamin" value="Perempuan" required> Perempuan</label>
        </p>
        <p>
            <label>Agama: </label>
            <select name="agama" required>
                <option value="">--Pilih--</option>
                <option value="Islam">Islam</option>
                <option value="Kristen">Kristen</option>
                <option value="Hindu">Hindu</option>
                <option value="Budha">Budha</option>
                <option value="Lainnya">Lainnya</option>
            </select>
        </p>
        <p>
            <input type="submit" name="daftar" value="Daftar">
        </p>
    </form>

    <p><a href="index.php">Kembali ke Menu</a></p>
</body>
</html>
