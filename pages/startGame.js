const nameInput = document.querySelector("#playerName");
const passwordInput = document.querySelector("#playerPassword");
const form = document.querySelector("#login");

let players = JSON.parse(localStorage.getItem("players")) || [];
form.onsubmit = b => {
    b.preventDefault();

    let regex = /^[/w/s/d]{2,15}$/.test(nameInput);
    if (!regex) {
        document.querySelector("#errorName").innerText = "הכנס שם המכיל אותיות באנגלית או בעברית או מספרים בלבד"
    }
    const a = players.find(p => p.name == nameInput.value);
    localStorage.setItem("currentPlayer", nameInput.value);
    if (a)
        if (a.password == passwordInput.value)
            location.href = "pages/game.html";
        else
            document.querySelector("#errorPas").innerText =
                "סיסמא שגויה!";
    else {
        players.push({ name: nameInput.value, password: passwordInput.value });
        localStorage.setItem("players", JSON.stringify(players));
        location.href = "pages/game.html";
    }
}
