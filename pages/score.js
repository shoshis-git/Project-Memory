let arr = JSON.parse(localStorage.getItem("scores")) || [];
const div = document.querySelector("#scores5");

arr.forEach(item => {
    let newDiv = document.createElement("div");
    div.append(newDiv);
    newDiv.classList.add("divscores");
    newDiv.innerText = "שם: " + item.name + "\n נקודות: " + item.score + "\nתאריך: " + item.date;
});


document.querySelector("#yes").onclick = () => {
    location.href = "game.html"
}
document.querySelector("#no").onclick = () => {
    location.href = "../startGame.html"
}