const url = 'https://dataportal.livsmedelsverket.se/livsmedel/api/v1/livsmedel'
const matVal = document.getElementById("matVal")
const sokInput = document.querySelector("input[type='search']")

sokInput.addEventListener("focus", function() {
    if (sokInput.value !== "") sokInput.dispatchEvent(new Event("input"))
})

sokInput.addEventListener("blur", function() {
    setTimeout(function() { matVal.style.display = "none" }, 150)
})

sokInput.addEventListener("input", function() {
    const searchValue = sokInput.value.toLowerCase()
    if (searchValue === "") { matVal.style.display = "none"; return }

    matVal.style.display = "block"
    const items = matVal.querySelectorAll("li")
    items.forEach(function(li) {
        li.style.display = li.textContent.toLowerCase().startsWith(searchValue) ? "block" : "none"
    })
})

fetch(url + "?limit=3000")
    .then(function(response) { return response.json() })
    .then(function(data) {
        console.log(data)
        const valdMat = document.getElementById("valdMat")

        //food list search
        data.livsmedel.forEach(function(food) {
            const li = document.createElement("li")
            li.textContent = food.namn




            //food item
            li.addEventListener("click", function() {
                fetch(url + "/" + food.nummer + "/naringsvarden?sprak=1")
                    .then(function(r) { return r.json() })
                    .then(function(nutrients) {
                        console.log(nutrients)

                        const card = document.createElement("div")
                        card.className = "cardDiv"
                        const titel = document.createElement("h5")
                        titel.textContent = food.namn
                        card.appendChild(titel)

                        const gramDiv = document.createElement("div")
                        gramDiv.className = "gramDiv"
                        const gram = document.createElement("h6")
                        gramDiv.appendChild(gram)
                        card.appendChild(gramDiv)
                        const nutrientDiv = document.createElement("div")
                        nutrientDiv.className = "nutrientDiv"

                        const proteinP = document.createElement("p")
                        const kolhP = document.createElement("p")
                        const fettP = document.createElement("p")
                        const kcalP = document.createElement("p")
                        nutrientDiv.append(proteinP, kolhP, fettP, kcalP)






                        addMeal(
                            food.nummer, food.namn,
                            nutrients.find(function(n) { return n.euroFIRkod === "PROT" }).varde,
                            nutrients.find(function(n) { return n.euroFIRkod === "CHO" }).varde,
                            nutrients.find(function(n) { return n.euroFIRkod === "FAT" }).varde,
                            nutrients.find(function(n) { return n.euroFIRkod === "ENERC" && n.enhet === "kcal" }).varde,
                            { gram, proteinP, kolhP, fettP, kcalP }
                        )
                        updateDisplay(food.nummer, 100)

                        const slider = document.createElement("input")
                        slider.type = "range"
                        slider.min = 0
                        slider.max = 500
                        slider.value = 100

                        
                        slider.addEventListener("input", function() { updateDisplay(food.nummer, Number(slider.value)) })
                        gramDiv.appendChild(slider)

                        card.appendChild(nutrientDiv)
                        valdMat.appendChild(card)
                    })






                    .catch(function(error) { console.log("Något gick fel med att skapa kortet" + error) })
            })
            matVal.appendChild(li)
        })
    })
    .catch(function(error) { console.log("Något gick fel med api data" + error) })
