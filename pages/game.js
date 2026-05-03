const time = 30000;

const printCards = () => {
    localStorage.setItem("currentScore", 0);
    currentPlayer = localStorage.getItem("currentPlayer");
    document.querySelector("#title_with_name").innerText = "שלום " + currentPlayer + "!";
    for (let i = 0; i < cards.length; i++) {
        const button = document.createElement('button');
        const img = document.createElement('img');

        document.querySelector('#blackboard').append(button);
        button.append(img);

        img.src = cards[i].src;
        img.alt = cards[i].alt;
        button.className = 'card_btn';
        button.id = "card" + (i + 1);
        img.style.display = 'none';
    }

    document.querySelector("#gameTime").innerText = "seconds: " + time / 1000;
    document.querySelector("#score").innerText = "points: " + 0;
}


let count = 0;

const checkWorthCards = () => {
    const cardBtn = document.querySelectorAll(".card_btn");

    if (openCard1.firstChild.alt == openCard2.firstChild.alt) {
        count += 2;
        openCard1.classList.add("notExist");
        openCard1.firstChild.style.display = "none";
        openCard1.disabled = true;

        openCard2.classList.add("notExist");
        openCard2.firstChild.style.display = "none";
        openCard2.disabled = true;

        let points = localStorage.getItem("currentScore") || 0;
        points = Number(points);
        points++;
        document.querySelector("#score").innerText = "points: " + points;
        localStorage.setItem("currentScore", JSON.stringify(points));
    }

    closeImg(openCard1);
    closeImg(openCard2);

    cardBtn.forEach(b => { if (!(b.classList.contains("notExist"))) b.disabled = false; });

    if (cards.length == count)
        endGame();
}

const openImg = (btn) => {
    btn.firstChild.style = "block";
}


const closeImg = (btn) => {
    btn.firstChild.style.display = "none";
}

const endGame = () => {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.push({
        name: localStorage.getItem("currentPlayer"),
        score: localStorage.getItem("currentScore"),
        date: new Date()
    })
    scores.sort((c1, c2) => c2.score - c1.score)
    if (scores.length > 5)
        scores = scores.slice(0, 5)

    localStorage.setItem("scores", JSON.stringify(scores));
    location.href = "score.html";
}

let openCard1 = 0, openCard2 = 0, countClick = 0;

const playGame = () => {
    const cardsBtn = document.querySelectorAll(".card_btn");
    cardsBtn.forEach(btn => {
        btn.onclick = () => {
            switch (countClick) {
                case 0:
                    openCard1 = btn;
                    countClick++;
                    openImg(openCard1);
                    btn.disabled = true;
                    break;
                case 1:
                    openCard2 = btn;
                    countClick++;
                    openImg(openCard2);
                    btn.disabled = true;
                    cardsBtn.forEach(b => b.disabled = true);
                    setTimeout(() => {
                        countClick = 0;
                        checkWorthCards();
                    }, 700);
            }
        }
    })
};

window.onload = () => {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    setTimeout(endGame, time);
    let index = time / 1000;
    setInterval(function () { index--; document.querySelector("#gameTime").innerText = "seconds: " + index; }, 1000);
    printCards();
    playGame();
}