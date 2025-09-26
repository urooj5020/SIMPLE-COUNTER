
console.log("hehehee.....")

let input = document.getElementById("input")

let btnone = document.getElementById("increment")

let btntwo = document.getElementById("decrement")

btnone.addEventListener("click", (e) => {
    e.preventDefault()
    if (isNaN(input.value)) {
        alert("only numbers are allowed")
        input.value = ""
    }
    if (input.value < 1) {
        input.value = 1;
    } else {
        const sum = () => {
            let newval = Number(input.value) + 1
            console.log(newval)
            input.value = newval
        }
        sum()
    }


})


btntwo.addEventListener("click", (e) => {
    e.preventDefault()
    if (isNaN(input.value)) {
        alert("only numbers are allowed")
        input.value = ""
    }
    if (input.value < 1) {
        input.value = 1;
    } else {
        const minus = () => {
            let newval = Number(input.value) - 1
            console.log(newval)
            input.value = newval
        }
        minus()
    }


})
