const allQuestions = [

    ...cQuestions,

    ...dsQuestions,

    ...daaQuestions,

    ...javaQuestions

];

// VARIABLES
let quizQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 900;
let timer;
let userAnswers = {};

const question = document.getElementById("question");
const options = document.getElementById("options");
const feedback = document.getElementById("feedback");

// START BUTTON
document
.getElementById("start-btn")
.addEventListener("click", startQuiz);

// START QUIZ
function startQuiz(){

    score = 0;
    currentQuestion = 0;
    userAnswers = {};
    timeLeft = 900;

    clearInterval(timer);

    const subject =
    document.getElementById("subject").value;

    if(subject === "ALL"){

        quizQuestions = [...allQuestions];

    }else{

        quizQuestions =
        allQuestions.filter(
            q => q.subject === subject
        );
    }

    if(quizQuestions.length === 0){

        alert("No questions available for this topic.");

        return;
    }

    quizQuestions =
    quizQuestions.sort(
        () => Math.random() - 0.5
    );

    if(quizQuestions.length > 15){

        quizQuestions =
        quizQuestions.slice(0,15);
    }

    document
    .getElementById("subject-selection")
    .classList.add("hidden");

    document
    .getElementById("quiz-container")
    .classList.remove("hidden");

    document
    .getElementById("score")
    .textContent = "Score: 0";

    createNavigation();

    startTimer();

    loadQuestion();
}

// QUESTION PALETTE
function createNavigation(){

    let navigation =
    document.getElementById("navigation");

    navigation.innerHTML = "";

    for(let i=0;i<quizQuestions.length;i++){

        let box =
        document.createElement("div");

        box.classList.add("nav-box");

        box.textContent = i + 1;

        box.onclick = ()=>{

            currentQuestion = i;

            loadQuestion();
        };

        navigation.appendChild(box);
    }

    updatePalette();
}

// UPDATE PALETTE COLORS
function updatePalette(){

    let boxes =
    document.querySelectorAll(".nav-box");

    boxes.forEach((box,index)=>{

        box.classList.remove(
            "nav-current",
            "nav-answered"
        );

        if(userAnswers[index]){

            box.classList.add(
                "nav-answered"
            );
        }

        if(index === currentQuestion){

            box.classList.add(
                "nav-current"
            );
        }

    });
}

// LOAD QUESTION
function loadQuestion(){

    let q =
    quizQuestions[currentQuestion];

    document
    .getElementById("question-number")
    .textContent =
    `Question ${currentQuestion + 1}/${quizQuestions.length}`;

    question.textContent =
    q.question;

    options.innerHTML = "";

    feedback.innerHTML = "";

    const labels =
    ["A","B","C","D"];

    q.options.forEach(
        (option,index)=>{

        let btn =
        document.createElement("button");

        btn.className =
        "option-btn";

        btn.innerHTML =
        `<b>${labels[index]}.</b> ${option}`;

        btn.onclick =
        ()=>checkAnswer(option);

        options.appendChild(btn);

    });

    updateProgress();

    updatePalette();
}

// CHECK ANSWER
function checkAnswer(selected){

    let q =
    quizQuestions[currentQuestion];

    if(userAnswers[currentQuestion]){
        return;
    }

    userAnswers[currentQuestion] =
    selected;

    let buttons =
    document.querySelectorAll(
        ".option-btn"
    );

    buttons.forEach(btn=>{

        btn.disabled = true;

        if(
            btn.innerText.includes(
                q.answer
            )
        ){

            btn.classList.add(
                "correct"
            );
        }

        if(
            btn.innerText.includes(
                selected
            ) &&
            selected !== q.answer
        ){

            btn.classList.add(
                "wrong"
            );
        }

    });

    if(selected === q.answer){

        score++;

        document
        .getElementById("score")
        .textContent =
        `Score: ${score}`;
    }

    feedback.innerHTML =
    `
    <p>
    Correct Answer:
    <b>${q.answer}</b>
    </p>

    <p>
    ${q.explanation}
    </p>
    `;

    updatePalette();
}

// TIMER
function startTimer(){

    timer =
    setInterval(()=>{

        let minutes =
        Math.floor(timeLeft/60);

        let seconds =
        timeLeft%60;

        document
        .getElementById("timer")
        .textContent =
        `${minutes}:${seconds
            .toString()
            .padStart(2,'0')}`;

        timeLeft--;

        if(timeLeft < 0){

            clearInterval(timer);

            showResult();
        }

    },1000);
}

// PROGRESS BAR
function updateProgress(){

    let percent =
    (
        (currentQuestion + 1)
        /
        quizQuestions.length
    ) * 100;

    document
    .getElementById("progress-bar")
    .style.width =
    percent + "%";
}

// RESULT
function showResult(){

    clearInterval(timer);

    document
    .getElementById("quiz-container")
    .classList.add("hidden");

    document
    .getElementById("result-container")
    .classList.remove("hidden");

    let percentage =
    (
        score
        /
        quizQuestions.length
    ) * 100;

    document
    .getElementById("result-container")
    .innerHTML =
    `
    <h1>Quiz Completed</h1>

    <h2>
    Score:
    ${score}/${quizQuestions.length}
    </h2>

    <h2>
    Percentage:
    ${percentage.toFixed(2)}%
    </h2>
    `;
}

// PREVIOUS BUTTON
document
.getElementById("prev-btn")
.addEventListener("click",()=>{

    if(currentQuestion > 0){

        currentQuestion--;

        loadQuestion();
    }

});

// NEXT BUTTON
document
.getElementById("next-btn")
.addEventListener("click",()=>{

    if(
        currentQuestion <
        quizQuestions.length - 1
    ){

        currentQuestion++;

        loadQuestion();

    }else{

        showResult();
    }

});