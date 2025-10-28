const questions = [
    {
        question: "Is Megaknight broken?",
        options: ["No", "yes", "I dont play Clash Royal lol?", "Just Knight and larrys bro?"],
        answer: 0
    },
    {
        question: "Which album did Juice WRLD make second?",
        options: ["DRFL(Death Race for Love", "Goodbye & Good Riddance", "Legends Never Die", "TPNE(The Party Never Ends)"],
        answer: 0
    },
    {
        question: "Why is 6 scared of 7?",
        options: ["6767676767676767", "7 ate 9", "This is a cringe question", "idk man" ],
        answer: 1
    },
    {
        question: "Are you alone.",
        options: ["What?", "No", "yes", "This is getting weird man..."],
        answer: 0
    },
    {
        question: "Are you sure.",
        options: ["Bro shutup", "Yes", "No", "Wouldn't you like to know wheaters boy"],
        answer: 1
    },
    {
        question: "How many shine sprites are in 'Super Mario Sunshine' ",
        options: ["68", "192", "120", "154"],
        answer: 2
    },
    {
        question: "What color was Freddy from FNAF (Five Nights at Freddy's)",
        options: ["Black", "Blue", "yellow", "Brown"],
        answer: 3
    },
    {
        question: "Is Type://Soul the best game on roblox",
        options: ["FUG NA", "YES TYPE SOUL IS THE GREATEST GAME KNOWN TO MAN", "What is a typa sol", "bruh"],
        answer: 1
    },
    {
        question: "What CSET class is this for?",
        options: ["105", "120", "110", "115"],
        answer: 0
    },
    {
        question: "Is the AM class the better class",
        options: ["naw we sux", "WE DA BEST MUSIC", "i really dont care", "bruh pt2"],
        answer: 1
    },
]

const timerDisplay = document.getElementById("timer")
    let secondsElapsed = 0
    let countUpInterval;

function startTimer(){
    countUpInterval = setInterval(() =>{
        const mintues = Math.floor(secondsElapsed / 60)
        const seconds = secondsElapsed % 60
        timerDisplay.textContent =`Time: ${mintues.toString().padStart(2, `0`)}:${seconds.toString().padStart(2, `0`)}`
        secondsElapsed++;
    }, 1000)
}

const questionContainer = document.getElementById("question-container")
const quizForm = document.getElementById("quiz-form")
const resultDiv = document.getElementById("result")
const restartBtn = document.getElementById("restart-btn")

function processQuestions(){
    questions.forEach((q, index) =>{
        const div = document.createElement("div")
        div.classList.add("question-block")

        const questionTitle = document.createElement("p")
        questionTitle.textContent = `${index + 1}. ${q.question}`
        div.appendChild(questionTitle)

        q.options.forEach((option, i) =>{
            const label = document.createElement("label")
            const input = document.createElement("input")
            input.type = "radio"
            input.name = `question-${index}`
            input.value = i
            label.setAttribute("data-correct", i === q.answer ? "true" : "false")
            label.appendChild(input)
            label.appendChild(document.createTextNode(option))
            div.appendChild(label)
        })
        questionContainer.appendChild(div)
    })
}
quizForm.addEventListener("submit", function(e){
    e.preventDefault()
    let score = 0
    let allAnswered = true


    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`)
        if (!selected) {
            allAnswered = false
        } else if (parseInt(selected.value) === q.answer) {
            score++
        }
    })
    if (!allAnswered) {
        clearInterval(countUpInterval)
        alert("Answer da rest of dem questions bru")
        return
    }
        clearInterval(countUpInterval)

       
    
    resultDiv.textContent = `Your score is ${score} out of ${questions.length} You took ${timerDisplay.textContent.replace(`Time: `, ``)}`
    resultDiv.classList.remove("hidden")
    setTimeout(() => resultDiv.classList.add("visible"), 50)
    restartBtn.classList.remove("hidden")
    quizForm.classList.add("hidden")
    document.querySelectorAll("label").forEach(label => {
    
        if (label.getAttribute("data-correct") !== "true"){
        label.style.backgroundColor = "#014421"
        label.style.borderRadius = "4px"
        label.style.padding = "2px 6px" 
        label.style.color = "#fff";
    }
})
})
restartBtn.addEventListener("click", () => {
    location.reload()
})
processQuestions()
startTimer()