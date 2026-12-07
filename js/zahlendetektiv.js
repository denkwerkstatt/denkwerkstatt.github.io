let maxZahl = 100;
let zahlen = [];

let geheimzahl;
let hinweise = [];
let aktuellerHinweis = 0;
let geloest = false;

const zahlenfeld = document.querySelector("#zahlenfeld");
const hinweisliste = document.querySelector("#hinweise");
const zahlenraum = document.querySelector("#zahlenraum");
const schwierigkeit = document.querySelector("#schwierigkeit");
const meldung = document.querySelector("#meldung");


// Zufallszahl

function zufall(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Array mischen

function mischen(array) {

    const kopie = [...array];

    for (let i = kopie.length - 1; i > 0; i--) {

        const j = zufall(0, i);

        [kopie[i], kopie[j]] = [kopie[j], kopie[i]];

    }

    return kopie;

}


// Mathematische Hilfsfunktionen

function quersumme(n) {

    return String(n)
        .split("")
        .reduce((summe, ziffer) => summe + Number(ziffer), 0);

}

function einerziffer(n) {
    return n % 10;
}

function zehnerziffer(n) {
    return Math.floor(n / 10) % 10;
}

function ziffernprodukt(n) {
    return zehnerziffer(n) * einerziffer(n);
}

function zifferndifferenz(n) {
    return Math.abs(zehnerziffer(n) - einerziffer(n));
}

function istQuadratzahl(n) {
    return Number.isInteger(Math.sqrt(n));
}


// Zahlenraum aktualisieren

function aktualisiereZahlenraum() {

    maxZahl = Number(zahlenraum.value);

    zahlen = Array.from(
        { length: maxZahl },
        (_, i) => i + 1
    );

    const spalten = maxZahl === 25 ? 5 : 10;

    zahlenfeld.style.gridTemplateColumns =
        `repeat(${spalten}, 1fr)`;

    erstelleAufgabe();

}


// Zahlenfeld erstellen

function erstelleZahlenfeld() {

    zahlenfeld.innerHTML = "";
    meldung.textContent = "";
    geloest = false;

    zahlen.forEach(n => {

        const button = document.createElement("button");

        button.textContent = n;
        button.className = "zahl";
        button.dataset.zahl = n;

        button.addEventListener("click", () => {

            if (geloest) {
                return;
            }

            if (n === geheimzahl) {

                zeigeLoesung();

                meldung.textContent =
                    `Richtig! Die gesuchte Zahl ist ${geheimzahl}!`;

            } else {

                button.classList.toggle("ausgeschlossen");

            }

        });

        zahlenfeld.appendChild(button);

    });

}


// Einfache Hinweise

function leichteHinweise(n) {

    const liste = [];

    const abstand = Math.max(
        3,
        Math.floor(maxZahl / 10)
    );

    const untergrenze = Math.max(
        0,
        n - zufall(abstand, abstand * 3)
    );

    const obergrenze = Math.min(
        maxZahl + 1,
        n + zufall(abstand, abstand * 3)
    );

    liste.push({

        text: `Meine Zahl ist größer als ${untergrenze}.`,
        test: x => x > untergrenze

    });

    liste.push({

        text: `Meine Zahl ist kleiner als ${obergrenze}.`,
        test: x => x < obergrenze

    });

    liste.push({

        text: n % 2 === 0
            ? "Meine Zahl ist gerade."
            : "Meine Zahl ist ungerade.",

        test: x => x % 2 === n % 2

    });

    liste.push({

        text: `Die Einerziffer meiner Zahl ist ${einerziffer(n)}.`,
        test: x => einerziffer(x) === einerziffer(n)

    });

    liste.push({

        text: `Die Zehnerziffer meiner Zahl ist ${zehnerziffer(n)}.`,
        test: x => zehnerziffer(x) === zehnerziffer(n)

    });

    return liste;

}


// Mittelschwere Hinweise

function mittlereHinweise(n) {

    const liste = [];

    liste.push({

        text: `Die Quersumme meiner Zahl ist ${quersumme(n)}.`,
        test: x => quersumme(x) === quersumme(n)

    });

    for (let teiler = 3; teiler <= 9; teiler++) {

        if (n % teiler === 0) {

            liste.push({

                text: `Meine Zahl ist durch ${teiler} teilbar.`,
                test: x => x % teiler === 0

            });

        }

    }

    if (istQuadratzahl(n)) {

        liste.push({

            text: "Meine Zahl ist eine Quadratzahl.",
            test: x => istQuadratzahl(x)

        });

    }

    return liste;

}


// Schwere Hinweise

function schwereHinweise(n) {

    const liste = [];

    if (n < 10 || n > 99) {
        return liste;
    }

    const z = zehnerziffer(n);
    const e = einerziffer(n);

    liste.push({

        text: `Das Produkt meiner beiden Ziffern ist ${ziffernprodukt(n)}.`,

        test: x =>
            x >= 10 &&
            x <= 99 &&
            ziffernprodukt(x) === ziffernprodukt(n)

    });

    liste.push({

        text: `Die Differenz meiner beiden Ziffern ist ${zifferndifferenz(n)}.`,

        test: x =>
            x >= 10 &&
            x <= 99 &&
            zifferndifferenz(x) === zifferndifferenz(n)

    });

    if (z > e) {

        liste.push({

            text: "Meine Zehnerziffer ist größer als meine Einerziffer.",

            test: x =>
                x >= 10 &&
                x <= 99 &&
                zehnerziffer(x) > einerziffer(x)

        });

    } else if (z < e) {

        liste.push({

            text: "Meine Zehnerziffer ist kleiner als meine Einerziffer.",

            test: x =>
                x >= 10 &&
                x <= 99 &&
                zehnerziffer(x) < einerziffer(x)

        });

    } else {

        liste.push({

            text: "Meine beiden Ziffern sind gleich.",

            test: x =>
                x >= 10 &&
                x <= 99 &&
                zehnerziffer(x) === einerziffer(x)

        });

    }

    return liste;

}


// Neue Aufgabe generieren

function erstelleAufgabe() {

    const stufe = schwierigkeit.value;

    let gefunden = false;

    for (let versuch = 0; versuch < 2000; versuch++) {

        geheimzahl = stufe === "schwer"
            ? zufall(10, Math.min(99, maxZahl))
            : zufall(1, maxZahl);

        const leicht = leichteHinweise(geheimzahl);
        const mittel = mittlereHinweise(geheimzahl);
        const schwer = schwereHinweise(geheimzahl);

        if (stufe === "leicht") {

            hinweise = mischen(leicht).slice(0, 4);

        } else if (stufe === "mittel") {

            hinweise = [
                ...mischen(leicht).slice(0, 2),
                ...mischen(mittel).slice(0, 2)
            ];

        } else {

            hinweise = [
                ...mischen(leicht).slice(0, 1),
                ...mischen(mittel).slice(0, 1),
                ...mischen(schwer).slice(0, 2)
            ];

        }

        if (hinweise.length !== 4) {
            continue;
        }

        const kandidaten = zahlen.filter(n =>
            hinweise.every(h => h.test(n))
        );

        if (kandidaten.length !== 1 ||
            kandidaten[0] !== geheimzahl) {

            continue;

        }

        // Der letzte Hinweis soll das Rätsel entscheiden.

        let passendeReihenfolge = false;

        for (let i = 0; i < hinweise.length; i++) {

            const letzte = hinweise[i];

            const ersteDrei = hinweise.filter(
                (_, index) => index !== i
            );

            const verbleibend = zahlen.filter(n =>
                ersteDrei.every(h => h.test(n))
            );

            if (verbleibend.length >= 2) {

                hinweise = [
                    ...mischen(ersteDrei),
                    letzte
                ];

                passendeReihenfolge = true;
                break;

            }

        }

        if (!passendeReihenfolge) {
            continue;
        }

        gefunden = true;
        break;

    }


    // Sichere Ersatzaufgaben

    if (!gefunden) {

        geheimzahl = 12;

        if (stufe === "leicht") {

            hinweise = [

                {
                    text: "Meine Zahl ist größer als 5.",
                    test: n => n > 5
                },

                {
                    text: "Meine Zahl ist kleiner als 20.",
                    test: n => n < 20
                },

                {
                    text: "Meine Zahl ist gerade.",
                    test: n => n % 2 === 0
                },

                {
                    text: "Meine Einerziffer ist 2.",
                    test: n => einerziffer(n) === 2
                }

            ];

        } else if (stufe === "mittel") {

            hinweise = [

                {
                    text: "Meine Zahl ist kleiner als 20.",
                    test: n => n < 20
                },

                {
                    text: "Meine Zahl ist gerade.",
                    test: n => n % 2 === 0
                },

                {
                    text: "Meine Zahl ist durch 3 teilbar.",
                    test: n => n % 3 === 0
                },

                {
                    text: "Die Quersumme meiner Zahl ist 3.",
                    test: n => quersumme(n) === 3
                }

            ];

        } else {

            hinweise = [

                {
                    text: "Meine Zahl ist kleiner als 30.",
                    test: n => n < 30
                },

                {
                    text: "Meine Zahl ist durch 3 teilbar.",
                    test: n => n % 3 === 0
                },

                {
                    text: "Das Produkt meiner beiden Ziffern ist 2.",
                    test: n =>
                        n >= 10 &&
                        n <= 99 &&
                        ziffernprodukt(n) === 2
                },

                {
                    text: "Meine Zehnerziffer ist kleiner als meine Einerziffer.",
                    test: n =>
                        n >= 10 &&
                        n <= 99 &&
                        zehnerziffer(n) < einerziffer(n)
                }

            ];

        }

    }

    aktuellerHinweis = 0;

    hinweisliste.innerHTML = "";

    document.querySelector("#hinweis").disabled = false;

    erstelleZahlenfeld();

}


// Nächsten Hinweis anzeigen

function zeigeHinweis() {

    if (aktuellerHinweis >= hinweise.length) {
        return;
    }

    const li = document.createElement("li");

    li.textContent = hinweise[aktuellerHinweis].text;

    hinweisliste.appendChild(li);

    aktuellerHinweis++;

    if (aktuellerHinweis === hinweise.length) {

        document.querySelector("#hinweis").disabled = true;

    }

}


// Lösung anzeigen

function zeigeLoesung() {

    geloest = true;

    document.querySelectorAll(".zahl").forEach(button => {

        if (Number(button.dataset.zahl) === geheimzahl) {

            button.classList.remove("ausgeschlossen");
            button.classList.add("richtig");

        }

    });

    meldung.textContent = `Lösung: ${geheimzahl}`;

}


// Buttons verbinden

document.querySelector("#neu")
    .addEventListener("click", erstelleAufgabe);

document.querySelector("#hinweis")
    .addEventListener("click", zeigeHinweis);

document.querySelector("#loesung")
    .addEventListener("click", zeigeLoesung);

document.querySelector("#reset")
    .addEventListener("click", erstelleZahlenfeld);

zahlenraum.addEventListener(
    "change",
    aktualisiereZahlenraum
);

schwierigkeit.addEventListener(
    "change",
    erstelleAufgabe
);


// Spiel starten

aktualisiereZahlenraum();