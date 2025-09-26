
console.log("hehehee.....")

let input = document.getElementById("input")
let para = document.getElementById("para")


let btnone = document.getElementById("increment")

let btntwo = document.getElementById("decrement")

btnone.addEventListener("click", (e) => {
    e.preventDefault()
    if (isNaN(para.innerText)) {
        alert("only numbers are allowed")
        para.innerText = ""
    }
    if (para.innerText < 1) {
        para.innerText = 1;
    } else {
        const sum = () => {
            let newval = Number(para.innerText) + 1
            console.log(newval)
            para.innerText = newval
        }
        sum()
    }


})


btntwo.addEventListener("click", (e) => {
    e.preventDefault()
    if (isNaN(para.innerText)) {
        alert("only numbers are allowed")
        para.innerText = ""
    }
    if (para.innerText < 1) {
        para.innerText = 0;
    } else {
        const minus = () => {
            let newval = Number(para.innerText) - 1
            console.log(newval)
            para.innerText = newval
        }
        minus()
    }


})
