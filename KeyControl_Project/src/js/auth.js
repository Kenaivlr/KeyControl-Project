import { usuarios } from "./data.js";

const SESSION_KEY = "keycontrol_session"

export function login() {
    const usuario = document.getElementById("loginUsuario").value;
    const senha = document.getElementById("loginSenha").value;

    const user = usuarios.find(item => {
        return (
            item.usuario === usuario &&
            item.senha === senha
        );
    });

    if (!user) {
        alert("Login invalido");
        return;
    }
    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify(user)
    );

    initSession();

    window.location.reload();
}

export function initSession() {
    const session = JSON.parse(
        localStorage.getItem(
            SESSION_KEY
        )
    );

    if (!session) {
        document.getElementById(
            "loginScreen"
        ).style.display = "flex";

        document.getElementById(
            "mainContainer"
        ).style.display = "none";

        return;
    }

    document.getElementById(
        "loginScreen"
    ).style.display = "none";

    document.getElementById(
        "mainContainer"
    ).style.display = "block";

    applyPermissions(session)
}

export function applyPermissions(user) {

    const pdfBtn =
        document.getElementById(
            "generatePdfBtn"
        );

    if (user.tipo === "admin") {

        pdfBtn.style.display =
            "inline-block";

    }

    else {

        pdfBtn.style.display =
            "none";

    }

}

export function logout() {
    localStorage.removeItem("keycontrol_session");
    window.location.reload()
}

window.login = login;
window.logout = logout;

initSession();