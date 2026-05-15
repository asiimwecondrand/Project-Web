<?php session_start(); ?>
<!DOCTYPE html>
<html>
<head>
    <title>Uni-Library | Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="auth-overlay">
        <div class="auth-box">
            <div class="auth-header">
                <img src="logo.jpg" alt="Logo">
                <h2>Uni-Library Portal</h2>
            </div>

            <div id="register-view">
                <form action="auth.php" method="POST">
                    <input type="text" name="fullname" placeholder="Full Name" required>
                    <input type="text" name="reg_no" placeholder="Reg No" required>
                    <input type="password" name="password" placeholder="Password" required>
                    <button type="submit" name="register" class="must-btn">REGISTER</button>
                </form>
                <p>Already registered? <a href="#" onclick="document.getElementById('register-view').style.display='none'; document.getElementById('login-view').style.display='block';">Log In</a></p>
            </div>

            <div id="login-view" style="display: none;">
                <form action="auth.php" method="POST">
                    <input type="text" name="reg_no" placeholder="Reg No" required>
                    <input type="password" name="password" placeholder="Password" required>
                    <button type="submit" name="login" class="must-btn">LOG IN</button>
                </form>
                <p><a href="#" onclick="document.getElementById('login-view').style.display='none'; document.getElementById('register-view').style.display='block';">Back to Register</a></p>
            </div>
        </div>
    </div>
</body>
</html>