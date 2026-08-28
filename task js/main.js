var daraga = 0;
var elgawab;

alert("ابدأ اللعبة واكتب الإجابة");

elgawab = prompt("ما هي عاصمة مصر");
if (elgawab === "القاهرة") {
    alert("إجابتك صحيحة ممتاز");
    daraga = daraga + 1;
} else if (elgawab === "") {
    alert("حاول مرة أخرى");
} else {
    alert("الإجابة غلط");
}

elgawab = prompt("ما هو أكبر كوكب في المجموعة الشمسية");
if (elgawab === "المشتري") {
    alert("إجابتك صحيحة ممتاز");
    daraga = daraga + 1;
} else if (elgawab === "") {
    alert("حاول مرة أخرى");
} else {
    alert("الإجابة غلط");
}

elgawab = prompt("كم عدد قارات العالم");
if (elgawab === "7") {
    alert("إجابتك صحيحة ممتاز");
    daraga = daraga + 1;
} else if (elgawab === "") {
    alert("حاول مرة أخرى");
} else {
    alert("الإجابة غلط");
}

elgawab = prompt("ما هو الرمز الكيميائي للأكسجين");
if (elgawab === "O") {
    alert("إجابتك صحيحة ممتاز");
    daraga = daraga + 1;
} else if (elgawab === "") {
    alert("حاول مرة أخرى");
} else {
    alert("الإجابة غلط");
}

elgawab = prompt("ما هو الحيوان الذي يلقب بسفينة الصحراء");
if (elgawab === "الجمل") {
    alert("إجابتك صحيحة ممتاز");
    daraga = daraga + 1;
} else if (elgawab === "") {
    alert("حاول مرة أخرى");
} else {
    alert("الإجابة غلط");
}

alert("اللعبة خلصت نتيجتك هي " + daraga + " من 5");