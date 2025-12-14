<?php
session_start();

// Exemple d'utilisateurs (username => password)
// Tu pourras remplacer par une base de données plus tard
$users = [
    "yasmine" => "12345",
    "admin" => "admin123"
];

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['username'], $_POST['password'])) {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Vérification simple
    if (isset($users[$username]) && $users[$username] === $password) {
        // Login réussi : on crée la session et on redirige
        $_SESSION['username'] = $username;
        header('Location: index.html');
        exit;
    } else {
        // Login échoué
        $error = "Nom d'utilisateur ou mot de passe incorrect.";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Calm Login & Signup</title>
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" rel="stylesheet">
<style>
/* ---------- GLOBAL ---------- */
* { margin:0; padding:0; box-sizing:border-box; font-family:'Segoe UI', sans-serif; }
body {
    min-height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background: linear-gradient(135deg, #ffe6f0, #e0f7fa, #fff8e1);
    background-size: 400% 400%;
    animation: gradientBG 20s ease infinite;
}
@keyframes gradientBG {
    0%{background-position:0% 50%}
    50%{background-position:100% 50%}
    100%{background-position:0% 50%}
}
/* ---------- CONTAINER ---------- */
.container{
    width:400px;
    height:450px;
    perspective:1500px;
    position:relative;
}
/* ---------- CARD ---------- */
.card{
    position:absolute;
    top:0; bottom:0; left:0; right:0;
    margin:auto;
    width:100%;
    padding:40px;
    background:rgba(255,255,255,0.3);
    backdrop-filter: blur(20px);
    border-radius:30px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    color:#2e3d49;
    text-align:center;
    transition: transform 0.8s;
    backface-visibility:hidden;
}
#signup{ transform: rotateY(180deg); }
.container.show #login{ transform: rotateY(180deg); }
.container.show #signup{ transform: rotateY(0); }
/* ---------- HEADINGS ---------- */
h2{
    font-size:28px;
    margin-bottom:25px;
    color:#ff7eb9;
}
/* ---------- INPUTS ---------- */
input{
    width:100%;
    margin:12px 0;
    padding:15px 20px;
    border:none;
    border-radius:15px;
    background:rgba(255,255,255,0.5);
    color:#2e3d49;
    font-size:15px;
    box-shadow: inset 0 4px 10px rgba(0,0,0,0.05);
    transition: all 0.3s;
}
input:focus{
    outline:none;
    box-shadow: 0 0 10px #ff7eb9, 0 0 10px #add8e6;
}
/* ---------- BUTTON ---------- */
button{
    margin-top:20px;
    padding:15px;
    width:100%;
    border:none;
    border-radius:25px;
    background: linear-gradient(135deg,#ffb6c1,#add8e6,#fff8e1);
    color:#2e3d49;
    font-weight:bold;
    font-size:16px;
    cursor:pointer;
    transition: transform 0.2s, box-shadow 0.3s;
}
button:hover{
    transform: scale(1.05);
    box-shadow: 0 0 20px #ffb6c1, 0 0 20px #add8e6, 0 0 15px #fff8e1;
}
button:active{
    transform: scale(0.95);
}
/* ---------- TOGGLE ---------- */
.toggle{
    margin-top:15px;
    color:#ff91a4;
    cursor:pointer;
    text-decoration:underline;
    transition: color 0.3s;
}
.toggle:hover{
    color:#add8e6;
}
/* ---------- ERROR / SUCCESS ---------- */
.error{color:#ff8a80;margin-top:10px;font-weight:bold;}
.success{color:#80cbc4;margin-top:10px;font-weight:bold;}
/* ---------- RESPONSIVE ---------- */
@media(max-width:480px){
    .container{ width:90%; height:auto; padding:20px; }
}
</style>
</head>
<body>
<div class="container" id="box">

  <!-- Login Card -->
  <div class="card" id="login">
    <h2>Login</h2>
    <form method="POST" action="login.php">
      <input name="username" placeholder="Username" required>
      <input type="password" name="password" placeholder="Password" required>
      <button>Login</button>
    </form>
    <div class="toggle" onclick="toggle()">Create account</div>
    <div class="error"><?= $error ?></div>
  </div>

  <!-- Signup Card -->
  <div class="card" id="signup">
    <h2>Sign Up</h2>
    <form method="POST" action="signup.php">
      <input name="username" placeholder="Username" required>
      <input type="email" name="email" placeholder="Email" required>
      <input type="password" name="password" placeholder="Password" required>
      <input type="password" name="confirm_password" placeholder="Confirm Password" required>
      <button>Register</button>
    </form>
    <div class="toggle" onclick="toggle()">Already have account</div>
    <div class="success"><?= $_GET['success'] ?? '' ?></div>
  </div>

</div>

<script>
function toggle(){
    document.getElementById('box').classList.toggle('show');
}
</script>
</body>
</html>
