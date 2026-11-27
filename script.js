document.getElementById('toggleEye').addEventListener('click', function () {
    const pwdField = document.getElementById('password');
    if (pwdField.type === "password") {
        pwdField.type = "text";
    } else {
        pwdField.type = "password";
    }
});

document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === "cutie" && password === "sweetheart") {
        document.getElementById('loginMessage').innerText = "🌸 Welcome Cutie! 🌸";
    } else {
        document.getElementById('loginMessage').innerText = "❌ Incorrect username or password, sweetheart! 💕";
    }
});
