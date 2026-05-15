<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include("db.php");

if (isset($_POST['register'])) {
    $name = $_POST['fullname'];
    $reg = $_POST['reg_no'];
    $pass = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $sql = "INSERT INTO users (fullname, reg_no, password) VALUES ('$name', '$reg', '$pass')";
    if ($conn->query($sql) === TRUE) {
        echo "<script>alert('Registration Successful'); window.location='index.php';</script>";
    }
}

if (isset($_POST['login'])) {
    $reg = $_POST['reg_no'];
    $pass = $_POST['password'];

    $result = $conn->query("SELECT * FROM users WHERE reg_no='$reg'");
    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        if (password_verify($pass, $user['password'])) {
            $_SESSION['user_name'] = $user['fullname'];
            header("Location: dashboard.php");
        } else {
            echo "<script>alert('Invalid Password'); window.location='index.php';</script>";
        }
    } else {
        echo "<script>alert('User not found'); window.location='index.php';</script>";
    }
}
?>