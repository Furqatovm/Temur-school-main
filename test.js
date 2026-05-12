// Bu yerda quiz javascript codi joylashgan;
const questions =[
    {
        question: "what is your name",
        answers: [
            { text: "No i like banana", correct: false},
            { text: "my name is anna", correct: true},
            { text: "no i dont", correct: false},
            { text: "goodbye", correct: false},
        ]
    },
    {
        question: "Do you like banana",
        answers: [
            { text: "Yes i like", correct: true},
            { text: "Does he likes", correct: false},
            { text: "yes he likes", correct: false},
            { text: "Hi", correct: false},
        ]
    },
    {
        question: "Hi",
        answers: [
            { text: "salom", correct: true},
            { text: "Yomon", correct: false},
            { text: "Yaxshi", correct: false},
            { text: "jahldor", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    },
    {
        question: "Do you like coffee",
        answers: [
            { text: "yes he likes", correct: false},
            { text: "Yes you like", correct: false},
            { text: "Yes i like", correct: true},
            { text: "No he likes", correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons =document.getElementById("answer-buttons");
const nextBtn =document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML ="Next";
    showQuestion();
}

function showQuestion(){
    resetstate();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button =document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    } );


}

function resetstate(){
    nextBtn.style.display ="none";
    while (answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn  = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    } else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled =true;
    });
    nextBtn.style.display ="block";
    
}

function showScore(){
    resetstate();
    questionElement.innerHTML = `Siz ${score} ta topdingiz ${questions.length} tadan`;
    nextBtn.innerHTML ="Play again";
    nextBtn.style.display ="block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextBtn.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();