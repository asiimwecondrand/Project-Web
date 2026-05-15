// --- 0. DYNAMIC UI ENHANCEMENTS (Background & Styles) ---
const injectStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow-x: hidden;
            background: #0f172a; /* Fallback */
        }

        /* Animated Library Background */
        .library-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background: linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)),
                        url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000');
            background-size: cover;
            background-position: center;
            animation: moveBg 20s infinite alternate ease-in-out;
        }

        @keyframes moveBg {
            from { transform: scale(1.0); }
            to { transform: scale(1.1); }
        }

        /* Themed Table Styling */
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        thead tr {
            background-color: #1e293b; /* Dark Navy */
            color: #ffffff;
            text-align: left;
            font-weight: bold;
        }

        th, td {
            padding: 12px 15px;
            border-bottom: 1px solid #dddddd;
        }

        tbody tr:nth-of-type(even) {
            background-color: #f8fafc;
        }

        tbody tr:last-of-type {
            border-bottom: 2px solid #1e293b;
        }

        tbody tr:hover {
            background-color: #f1f5f9;
            transition: 0.3s;
        }
    `;
    document.head.appendChild(style);

    // Create background element
    const bg = document.createElement('div');
    bg.className = 'library-bg';
    document.body.prepend(bg);
};

injectStyles();

// --- 1. INITIAL DATABASE (I.T. Books) ---
const itBooks = [
    { title: "Web Design (BIT1203)", author: "MUST Dept" },
    { title: "Operating Systems", author: "William Stallings" },
    { title: "Database Systems", author: "C.J. Date" }
];

if (!localStorage.getItem('books_db')) {
    localStorage.setItem('books_db', JSON.stringify(itBooks));
}

// --- 2. AUTHENTICATION & SECURITY ---
function toggleAuth(view) {
    document.getElementById('register-view').style.display = view === 'register' ? 'block' : 'none';
    document.getElementById('login-view').style.display = view === 'login' ? 'block' : 'none';
}

document.getElementById('regForm').onsubmit = function(e) {
    e.preventDefault();
    const user = {
        name: document.getElementById('regFullName').value,
        reg: document.getElementById('regNo').value,
        pass: document.getElementById('regPass').value
    };
    let users = JSON.parse(localStorage.getItem('users_db')) || [];
    users.push(user);
    localStorage.setItem('users_db', JSON.stringify(users));
    alert("Registration Successful! Now Login.");
    toggleAuth('login');
};

document.getElementById('loginForm').onsubmit = function(e) {
    e.preventDefault();
    const reg = document.getElementById('loginRegNo').value;
    const pass = document.getElementById('loginPass').value;
    const users = JSON.parse(localStorage.getItem('users_db')) || [];
    const found = users.find(u => u.reg === reg && u.pass === pass);

    if (found) {
        document.getElementById('auth-overlay').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        document.getElementById('welcomeUser').innerText = `Welcome, ${found.name}`;
        syncDatabase();
    } else {
        document.getElementById('loginError').style.display = 'block';
    }
};

// --- 3. PANEL MANAGEMENT ---
function showSection(id) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'admin') loadTable();
}

// --- 4. DATABASE MANAGEMENT (CRUD) ---
function syncDatabase() {
    const list = document.getElementById('catalogList');
    const select = document.getElementById('bookSelect');
    const books = JSON.parse(localStorage.getItem('books_db'));

    if(list) list.innerHTML = books.map(b => `<li><strong>${b.title}</strong> by ${b.author}</li>`).join('');
    if(select) select.innerHTML = books.map(b => `<option value="${b.title}">${b.title}</option>`).join('');
}

// Admin adding a book
document.getElementById('addBookForm').onsubmit = function(e) {
    e.preventDefault();
    const newBook = {
        title: document.getElementById('newBookTitle').value,
        author: document.getElementById('newBookAuthor').value
    };
    let books = JSON.parse(localStorage.getItem('books_db'));
    books.push(newBook);
    localStorage.setItem('books_db', JSON.stringify(books));
    alert("Database Updated: Book added to catalog.");
    this.reset();
    syncDatabase();
};

// Student making a reservation
document.getElementById('bookForm').onsubmit = function(e) {
    e.preventDefault();
    const reservation = {
        student: document.getElementById('welcomeUser').innerText.replace("Welcome, ", ""),
        book: document.getElementById('bookSelect').value,
        date: document.getElementById('bookDate').value
    };
    let resDB = JSON.parse(localStorage.getItem('reservations_db')) || [];
    resDB.push(reservation);
    localStorage.setItem('reservations_db', JSON.stringify(resDB));
    alert("Reservation Saved to Database!");
    showSection('home');
};

function loadTable() {
    const body = document.getElementById('tableBody');
    const resDB = JSON.parse(localStorage.getItem('reservations_db')) || [];
    body.innerHTML = resDB.map(r => `<tr><td>${r.student}</td><td>${r.book}</td><td>${r.date}</td></tr>`).join('');
}

function logout() { location.reload(); }
function clearData() { if(confirm("Wipe Database?")) { localStorage.clear(); location.reload(); } }