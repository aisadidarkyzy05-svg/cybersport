
function chat() {
    const input = document.getElementById("userInput")
        .value.toLowerCase().trim();

    let reply = "";

    if (input === "") {
        reply = "Сұрағыңызды жазыңыз!";
    }
    else if (input.includes("dota") || input.includes("дота")) {
        reply = "Dota 2 — екі команда арасында өтетін стратегиялық MOBA ойыны. Оның танымал турнирі — The International.";
    }
    else if (input.includes("cs") || input.includes("кс")) {
        reply = "CS2 — командалық тактикалық шутер. Танымал жарыстарының бірі — BLAST Premier.";
    }
    else if (input.includes("valorant") || input.includes("вал") ) {
        reply = "Valorant — ерекше қабілеттері бар кейіпкерлер қатысатын тактикалық ойын.";
    }
    else if (input.includes("league") || input.includes("lol")) {
        reply = "League of Legends — әлемге танымал командалық MOBA ойыны.";
    }
    else if (input.includes("команда")) {
        reply = "Танымал командалар: Team Spirit, NAVI, G2 Esports және Fnatic.";
    }
    else if (input.includes("турнир")) {
        reply = "Танымал турнирлер: The International, BLAST Premier және VALORANT Champions.";
    }
    else if (input.includes("киберспорт")) {
        reply = "Киберспорт — компьютерлік ойындар бойынша өткізілетін кәсіби жарыстар.";
    }
    else if (input.includes("ойын")) {
        reply = "Танымал ойындар: Dota 2, CS2, Valorant және League of Legends.";
    }
    else if (input.includes("сәлем")) {
        reply = "Сәлем! Киберспорт туралы қандай ақпарат білгіңіз келеді?";
    }
    else if (input.includes("рахмет")) {
        reply = "Оқасы жоқ! Тағы сұрақтарыңыз болса, жауап беруге дайынмын.";
    }
    else {
        reply = "Кешіріңіз, сұрағыңызды нақтырақ жазыңыз. Мен ойындар, командалар және турнирлер туралы жауап бере аламын.";
    }

    document.getElementById("response").innerText =
        "🤖 Агент: " + reply;
}

document.getElementById("userInput")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            chat();
        }
    });

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("contactMessage").innerText =
            "Рахмет! Форма тексеруден өтті. Бұл демонстрациялық үлгі, хабарлама серверге жіберілмейді.";

        this.reset();
    });
