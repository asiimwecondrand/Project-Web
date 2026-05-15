<?php
include 'db.php';
session_start();
if (!isset($_SESSION['user_name'])) { header("Location: index.php"); }

// Handle Book Addition
if (isset($_POST['add_book'])) {
    $t = $_POST['title']; $a = $_POST['author'];
    $conn->query("INSERT INTO books (title, author) VALUES ('$t', '$a')");
}

// Handle Reservation
if (isset($_POST['reserve'])) {
    $user = $_SESSION['user_name'];
    $book = $_POST['book_title'];
    $date = $_POST['date'];
    $conn->query("INSERT INTO reservations (student_name, book_title, reserve_date) VALUES ('$user', '$book', '$date')");
    echo "<script>alert('Reserved successfully!');</script>";
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <nav class="navbar">
        <div class="logo">Uni-Library</div>
        <ul>
            <li onclick="location.href='#home'">Home</li>
            <li onclick="location.href='#booking'">Reserve</li>
            <li onclick="location.href='#admin'">Admin</li>
            <li><a href="logout.php" style="color:var(--must-yellow); text-decoration:none;">Logout</a></li>
        </ul>
    </nav>

    <div class="container">
        <section id="home" class="panel active">
            <div class="hero"><h1>Welcome, <?php echo $_SESSION['user_name']; ?></h1></div>
            <div class="card">
                <h3>Catalog</h3>
                <ul>
                    <?php
                    $books = $conn->query("SELECT * FROM books");
                    while($row = $books->fetch_assoc()) {
                        echo "<li><strong>".$row['title']."</strong> by ".$row['author']."</li>";
                    }
                    ?>
                </ul>
            </div>
        </section>

        <section id="booking" class="card">
            <h3>Reserve a Book</h3>
            <form method="POST">
                <select name="book_title">
                    <?php
                    $books = $conn->query("SELECT * FROM books");
                    while($row = $books->fetch_assoc()) { echo "<option>".$row['title']."</option>"; }
                    ?>
                </select>
                <input type="date" name="date" required>
                <button type="submit" name="reserve" class="must-btn">Confirm Reservation</button>
            </form>
        </section>

        <section id="admin" class="card">
            <h3>Admin: Add Book</h3>
            <form method="POST">
                <input type="text" name="title" placeholder="Book Title" required>
                <input type="text" name="author" placeholder="Author" required>
                <button type="submit" name="add_book" class="must-btn" style="background:green">Save</button>
            </form>

            <h3>Active Reservations</h3>
            <table>
                <thead><tr><th>Student</th><th>Book</th><th>Date</th></tr></thead>
                <tbody>
                    <?php
                    $res = $conn->query("SELECT * FROM reservations");
                    while($row = $res->fetch_assoc()) {
                        echo "<tr><td>".$row['student_name']."</td><td>".$row['book_title']."</td><td>".$row['reserve_date']."</td></tr>";
                    }
                    ?>
                </tbody>
            </table>
        </section>
    </div>
</body>
</html>