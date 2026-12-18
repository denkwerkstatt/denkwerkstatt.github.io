const mathPages = (() => {
    const rows = [
        ["brain","Kopfrechnen|Mental maths|Усний рахунок","Zahlen suchen, Paare bilden und Ziele erreichen.|Find numbers, match pairs and reach a target.|Шукай числа, складай пари й досягай мети."],
        ["multiply","Einmaleins|Times tables|Таблиця множення","Multiplizieren und dividieren.|Practise multiplication and division.|Тренуй множення й ділення."],
        ["money","Geld & Einkaufen|Money & shopping|Гроші й покупки","Preise vergleichen und Wechselgeld berechnen.|Compare prices and calculate change.|Порівнюй ціни й обчислюй решту."],
        ["ruler","Größen & Messen|Measurement|Величини й вимірювання","Längen, Gewichte und Volumen umrechnen.|Convert lengths, weights and volumes.|Переводь одиниці довжини, маси й об’єму."],
        ["clock","Zeit & Kalender|Time & calendars|Час і календар","Uhren lesen und Zeitspannen bestimmen.|Read clocks and work out durations.|Визначай час і тривалість подій."],
        ["pizza","Brüche & Dezimalzahlen|Fractions & decimals|Звичайні й десяткові дроби","Anteile erkennen und vergleichen.|Identify and compare parts of a whole.|Знаходь і порівнюй частини цілого."],
        ["triangle","Geometrie|Geometry|Геометрія","Formen, Winkel und Symmetrie entdecken.|Explore shapes, angles and symmetry.|Досліджуй фігури, кути й симетрію."],
        ["chart","Daten & Zufall|Data & probability|Дані й випадковість","Diagramme lesen und Chancen einschätzen.|Read charts and estimate chances.|Читай діаграми й оцінюй шанси."],
        ["puzzle","Mathematische Rätsel|Maths puzzles|Математичні головоломки","Mit Zahlen und Mustern knobeln.|Solve puzzles with numbers and patterns.|Розв’язуй задачі з числами й закономірностями."],
        ["search","Zahlenjäger|Number hunt|Полювання на числа","Finde zwei Zahlen und ihr Ergebnis.|Find two numbers and their result.|Знайди два числа та результат дії."],
        ["target","Zahlenpaare|Matching pairs|Числові пари","Verbinde jede Rechnung mit ihrem Ergebnis.|Match each calculation to its answer.|З’єднай кожен вираз із його значенням."],
        ["abacus","Rechenmeister|Target number|Майстер обчислень","Erreiche die Zielzahl mit allen Zahlen.|Use every number to reach the target.|Використай всі числа, щоб отримати задане число."]
    ];
    return rows.map(([icon,name,info],i)=>{
        const title="mathTitle"+i,description="mathInfo"+i;
        ["de","en","uk"].forEach((lang,j)=>{
            translations[lang][title]=name.split("|")[j];
            translations[lang][description]=info.split("|")[j];
        });
        return {icon,title,description,url:i===0?"kopfrechnen.html":i<9?null:"../aufgaben/"+["zahlenjaeger","zahlenpaare","rechenmeister"][i-9]+".html"};
    });
})();
