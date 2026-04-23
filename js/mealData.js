const mealData = []

function addMeal(id, namn, protein, kolh, fett, kcal, elements) {
    mealData.push({
        id: id,
        namn: namn,
        protein: protein,
        kolh: kolh,
        fett: fett,
        kcal: kcal,
        gram: 0,
        elements: elements
    })
    console.log("mealData:", mealData)
}

function updateDisplay(id, grams) {
    let meal = mealData.find(function (m) { return m.id === id })
    if (!meal) return
    meal.gram = grams
    const gramAmount = grams / 100   //mealData stores per 100/g
    const { gram, proteinP, kolhP, fettP, kcalP } = meal.elements

    gram.textContent = grams + " gram"
    proteinP.textContent = "Protein: " + (meal.protein * gramAmount).toFixed(1) + "g  (" + Math.round(meal.protein * gramAmount * 4) + " kcal)"
    kolhP.textContent = "Kolhydrater: " + (meal.kolh * gramAmount).toFixed(1) + "g  (" + Math.round(meal.kolh * gramAmount * 4) + " kcal)"
    fettP.textContent = "Fett: " + (meal.fett * gramAmount).toFixed(1) + "g  (" + Math.round(meal.fett * gramAmount * 9) + " kcal)"
    kcalP.textContent = "Totalt: " + Math.round(meal.kcal * gramAmount) + " kcal"
    updateTotals()
    console.log("mealData:", mealData)
}
function updateTotals() {
    let protein = 0, kolh = 0, fett = 0, kcal = 0
    mealData.forEach(function(meal) {
        const gramAmount = meal.gram / 100
        protein += meal.protein * gramAmount
        kolh += meal.kolh * gramAmount
        fett += meal.fett * gramAmount
        kcal += meal.kcal * gramAmount
    })
    document.getElementById("totalProtein").textContent = "Protein: " + protein.toFixed(1) + "g"
    document.getElementById("totalKolh").textContent = "Kolhydrater: " + kolh.toFixed(1) + "g"
    document.getElementById("totalFett").textContent = "Fett: " + fett.toFixed(1) + "g"
    document.getElementById("totalKcal").textContent = "Kalorier: " + Math.round(kcal) + " kcal"
}
