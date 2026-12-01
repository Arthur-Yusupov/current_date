const cells = document.querySelectorAll(".cell")
const draw = document.querySelector('.draw')
const button = document.querySelector('.button')
const nowMove = document.querySelector('.currentMove')
let currentMove = "X"
let isFinished = false
let count = 0
for (const cell of cells) {
    cell.addEventListener("click", () => { 
        if (cell.textContent === "" && !isFinished) {
            count += 1
            cell.textContent = currentMove
            if(isWin()){
                draw.textContent = "It's win"  + ' ' + currentMove
                isFinished = true
            }
            if (currentMove === "X") {
                currentMove = "O"
            }
            else {
                currentMove = "X"
            }
            nowMove.textContent = "Текущий ход: "  + currentMove
            if (count === 9 && !isFinished) {
                draw.textContent = "It's draw"
                isFinished = true
            }
        }
        
    })
}
button.addEventListener("click", ()=>{
    draw.textContent = ""
    for(const cell of cells){
        cell.textContent = ""
    }
    isFinished = false
    currentMove = "X"
    count = 0
})

const winCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
function isWin() {
    for (const combination of winCombinations) {
        if (cells[combination[0]].textContent == currentMove && cells[combination[1]].textContent == currentMove && cells[combination[2]].textContent == currentMove) {
            return true
        }
    }
    return false
}