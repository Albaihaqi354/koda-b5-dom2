const formLogin = document.getElementById("formLogin")

if(formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault()

        const username = document.getElementById("username")
        const password = document.getElementById("password")

        if(password.value.length < 6){
            showmodal("password minimal 6 karakter", "#ef4444")
            return
        }
        if (username.value == "admin" && password.value == "admin123"){
            const user = { 
                username: username.value,
                password: password.value
             }
            localStorage.setItem("user", JSON.stringify(user))
            showmodal("Login Berhasil", "#16a34a")
            setTimeout(() => {
                location.href = "home.html"
            }, 800)
        }
    })
}

const logout = document.getElementById("logoutBtn")

if(logout) {
    logout.addEventListener("click", function(event) {
        localStorage.removeItem("user")
        showmodal("Logout berhasil")
        setTimeout(() => {
            location.href = "index.html"
        }, 800)
    })
}

function showmodal(message, color){
    const modal = document.getElementById("modal")
    modal.textContent = message
    modal.style.background = color

    modal.classList.add("show")
    setTimeout(() => {
        modal.classList.remove("show")
    }, 3000)
}