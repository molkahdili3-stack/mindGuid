<?php
$servername = "localhost";      // Serveur MySQL (toujours localhost en local)
$username = "yasmine zaag";      // Ton username MySQL
$password = "1234";              // Ton mot de passe MySQL
$dbname = "users_db";            // Nom de la base de données

$conn = new mysqli($servername, $username, $password, $dbname);

// Vérification de la connexion
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
