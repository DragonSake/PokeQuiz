
const questions = [
    {
        q: "What is effective against Normal?",
        a: ["Grass", "Flying", "Dragon", "Fighting"],
        c: 3,
        why: "Fighting-type moves are super effective against Normal types."
    },
    {
        q: "What is effective against Fire-type Pokémon?",
        a: ["Water", "Grass", "Ice", "Bug"],
        c: 0,
        why: "Water-type moves are super effective against Fire types."
    },
    {
        q: "What is effective against Fire-type Pokémon?",
        a: ["Poison", "Psychic", "Ghost", "Ground"],
        c: 3,
        why: "Ground-type moves are super effective against Fire types."
    },
     {
        q: "What is effective against Fire-type Pokémon?",
        a: ["Dark", "Electric", "Rock", "Dragon"],
        c: 2,
        why: "Rock-type moves are super effective against Fire types."
    },
    {
        q: "Which type is super effective against Water?",
        a: ["Fire", "Electric", "Rock", "Poison"],
        c: 1,
        why: "Electric-type moves are super effective against Water types."
    },
    {
        q: "Which type is super effective against Water?",
        a: ["Fighting", "Poison", "Ground", "Grass"],
        c: 3,
        why: "Grass-type moves are super effective against Water types."
    },
    {
        q: "What is effective against Grass?",
        a: ["Ground", "Water", "Fire", "Electric"],
        c: 2,
        why: "Fire-type moves are super effective against Grass types."
    },
    {
        q: "What is effective against Grass?",
        a: ["Ice", "Rock", "Fighting", "Fairy"],
        c: 0,
        why: "Ice-type moves are super effective against Grass types."
    },
    {
        q: "What is effective against Grass?",
        a: ["Dragon", "Poison", "Steel", "Dark"],
        c: 1,
        why: "Poison-type moves are super effective against Grass types."
    },
    {
        q: "What is effective against Grass?",
        a: ["Dark", "Rock", "Fairy", "Flying"],
        c: 3,
        why: "Flying-type moves are super effective against Grass types."
    },
    {
        q: "What is effective against Grass?",
        a: ["Normal", "Steel", "Bug", "Ghost"],
        c: 2,
        why: "Bug-type moves are super effective against Grass types."
    },
    {
        q: "Which type is super effective against Electric?",
        a: ["Ground", "Bug", "Fighting", "Grass"],
        c: 0,
        why: "Ground-type moves are super effective against Electric types."
    },
    {
        q: "What is effective against Ice?",
        a: ["Water", "Poison", "Fire", "Normal"],
        c: 2,
        why: "Fire-type moves are super effective against Ice types."
    },
    {
        q: "What is effective against Ice?",
        a: ["Water", "Flying", "Dragon", "Fighting"],
        c: 3,
        why: "Fighting-type moves are super effective against Ice types."
    },
    {
        q: "What is effective against Ice?",
        a: ["Grass", "Rock", "Fairy", "Dragon"],
        c: 1,
        why: "Rock-type moves are super effective against Ice types."
    },
    {
        q: "What is effective against Ice?",
        a: ["Ghost", "Dark", "Steel", "Normal"],
        c: 2,
        why: "Steel-type moves are super effective against Ice types."
    },
    {
        q: "What is effective against Fighting?",
        a: ["Grass", "Poison", "Dragon", "Flying"],
        c: 3,
        why: "Flying-type moves are super effective against Fighting types."
    },
    {
        q: "What is effective against Fighting?",
        a: ["Psychic", "Normal", "Ghost", "Water"],
        c: 0,
        why: "Psychic-type moves are super effective against Fighting types."
    },
    {
        q: "What is effective against Fighting?",
        a: ["Fire", "Electric", "Dark", "Fairy"],
        c: 3,
        why: "Fairy-type moves are super effective against Fighting types."
    },
    {
        q: "What is effective against Poison?",
        a: ["Ice", "Fire", "Ground", "Rock"],
        c: 2,
        why: "Ground-type moves are super effective against Poison types."
    },
    {
        q: "What is effective against Poison?",
        a: ["Electric", "Psychic", "Steel", "Dark"],
        c: 1,
        why: "Psychic-type moves are super effective against Poison types."
    },
    {
        q: "What is effective against Ground?",
        a: ["Electric", "Water", "Poison", "Rock"],
        c: 1,
        why: "Water-type moves are super effective against Ground types."
    },
    {
        q: "What is effective against Ground?",
        a: ["Psychic", "Flying", "Ground", "Grass"],
        c: 3,
        why: "Grass-type moves are super effective against Ground types."
    },
    {
        q: "What is effective against Ground?",
        a: ["Ice", "Fighting", "Dragon", "Steel"],
        c: 0,
        why: "Ice-type moves are super effective against Ground types."
    },
    {
        q: "Which type is super effective against Flying?",
        a: ["Fighting", "Bug", "Electric", "Grass"],
        c: 2,
        why: "Electric-type moves are super effective against Flying types."
    },
    {
        q: "Which type is super effective against Flying?",
        a: ["Fire", "Ice", "Ghost", "Dark"],
        c: 1,
        why: "Ice-type moves are super effective against Flying types."
    },
    {
        q: "Which type is super effective against Flying?",
        a: ["Water", "Steel", "Fairy", "Rock"],
        c: 3,
        why: "Rock-type moves are super effective against Flying types."
    },
    {
        q: "Which type is super effective against Psychic?",
        a: ["Bug", "Dragon", "Electric", "Steel"],
        c: 0,
        why: "Bug-type moves are super effective against Psychic types."
    },
    {
        q: "Which type is super effective against Psychic?",
        a: ["Fairy", "Ghost", "Fighting", "Poison"],
        c: 1,
        why: "Ghost-type moves are super effective against Psychic types."
    },
    {
        q: "Which type is super effective against Psychic?",
        a: ["Ground", "Water", "Dark", "Ice"],
        c: 2,
        why: "Dark-type moves are super effective against Psychic types."
    },
    {
        q: "Which type is strong against Bug?",
        a: ["Fire", "Psychic", "Ghost", "Fairy"],
        c: 0,
        why: "Fire-type moves are super effective against Bug types."
    },
    {
        q: "Which type is strong against Bug?",
        a: ["Ice", "Poison", "Steel", "Flying"],
        c: 3,
        why: "Flying-type moves are super effective against Bug types."
    },
    {
        q: "Which type is strong against Bug?",
        a: ["Grass", "Rock", "Dragon", "Dark"],
        c: 1,
        why: "Rock-type moves are super effective against Bug types."
    },
    {
        q: "Which type is strong against Rock?",
        a: ["Water", "Electric", "Normal", "Psychic"],
        c: 0,
        why: "Water-type moves are super effective against Rock types."
    },
    {
        q: "Which type is strong against Rock?",
        a: ["Psychic", "Grass", "Dark", "Dragon"],
        c: 1,
        why: "Grass-type moves are super effective against Rock types."
    },
    {
        q: "Which type is strong against Rock?",
        a: ["Bug", "Fighting", "Fairy", "Ice"],
        c: 1,
        why: "Fighting-type moves are super effective against Rock types."
    },
    {
        q: "Which type is strong against Rock?",
        a: ["Rock", "Dark", "Ground", "Fairy"],
        c: 2,
        why: "Ground-type moves are super effective against Rock types."
    },
    {
        q: "Which type is strong against Rock?",
        a: ["Ghost", "Steel", "Dragon", "Electric"],
        c: 1,
        why: "Steel-type moves are super effective against Rock types."
    },
    {
        q: "Which type is strong against Ghost?",
        a: ["Ghost", "Fire", "Normal", "Ground"],
        c: 0,
        why: "Ghost-type moves are super effective against Ghost types."
    },
    {
        q: "Which type is strong against Ghost?",
        a: ["Water", "Fairy", "Flying", "Dark"],
        c: 3,
        why: "Dark-type moves are super effective against Ghost types."
    },
    {
        q: "Which type is strong against Dragon?",
        a: ["Rock", "Fighting", "Flying", "Ice"],
        c: 3,
        why: "Ice-type moves are super effective against Dragon types."
    },
    {
        q: "Which type is strong against Dragon?",
        a: ["Dragon", "Normal", "Poison", "Bug"],
        c: 0,
        why: "Dragon-type moves are super effective against Dragon types."
    },
    {
        q: "Which type is strong against Dragon?",
        a: ["Poison", "Fairy", "Psychic", "Ghost"],
        c: 1,
        why: "Fairy-type moves are super effective against Dragon types."
    },
    {
        q: "Which type is super effective against Dark?",
        a: ["Steel", "Electric", "Poison", "Fighting"],
        c: 3,
        why: "Fighting-type moves are super effective against Dark types."
    },
    {
        q: "Which type is super effective against Dark?",
        a: ["Flying", "Bug", "Poison", "Fire"],
        c: 1,
        why: "Bug-type moves are super effective against Dark types."
    },
    {
        q: "Which type is super effective against Dark?",
        a: ["Dark", "Ghost", "Fairy", "Psychic"],
        c: 2,
        why: "Fairy-type moves are super effective against Dark types."
    },
    {
        q: "Which type is super effective against Steel?",
        a: ["Fire", "Water", "Ghost", "Dark"],
        c: 0,
        why: "Fire-type moves are super effective against Steel types."
    }, 
    {
        q: "Which type is super effective against Steel?",
        a: ["Electric", "Poison", "Water", "Fighting"],
        c: 3,
        why: "Fighting-type moves are super effective against Steel types."
    }, 
    {
        q: "Which type is super effective against Steel?",
        a: ["Ghost", "Electric", "Ground", "Poison"],
        c: 2,
        why: "Ground-type moves are super effective against Steel types."
    },
    {
        q: "Which type is super effective against Fairy?",
        a: ["Ice", "Poison", "Psychic", "Dragon"],
        c: 1,
        why: "Poison-type moves are super effective against Fairy types."
    },
    {
        q: "Which type is super effective against Fairy?",
        a: ["Steel", "Electric", "Grass", "Flying"],
        c: 0,
        why: "Steel-type moves are super effective against Fairy types."
    }  
];

let index = 0;
let order = [];
let answered = false;

const el = id => document.getElementById(id);

// Shuffle questions for each new round
function shuffle() {
    order = [...questions.keys()];

    for (let i = order.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
}

// Display a question
function render() {
    answered = false;

    const item = questions[order[index]];

    el("question").textContent = item.q;
    el("answers").innerHTML = "";

    el("feedback").className = "feedback";
    el("feedback").textContent = "";

    el("status").textContent =
        "Choose one answer to make your move.";

    el("next").disabled = true;

    item.a.forEach((answer, i) => {
        const button = document.createElement("button");
        button.className = "answer";

        const letter = document.createElement("span");
        letter.className = "letter";
        letter.textContent = "ABCD"[i];

        const label = document.createElement("span");
        label.textContent = answer;

        button.append(letter, label);

        button.addEventListener("click", () => choose(i));

        el("answers").append(button);
    });
}

// Check the answer
function choose(choice) {
    if (answered) return;

    answered = true;

    const item = questions[order[index]];

    const buttons = [...el("answers").children];

    const correct = choice === item.c;

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === item.c) {
            button.classList.add("correct");
        } else if (i === choice) {
            button.classList.add("wrong");
        }
    });

    el("feedback").className =
        `feedback show ${correct ? "good" : "bad"}`;

    el("feedback").textContent =
        (correct ? "✨ Super effective! " : "Not quite! ") +
        item.why;

    el("status").textContent = correct
        ? "Great choice, Trainer!"
        : "Keep training — you've got this!";

    el("next").disabled = false;
}

// Go to next question forever
function next() {
    index++;

    if (index >= questions.length) {
        shuffle();
        index = 0;
    }

    render();
}

// Start the quiz
el("next").addEventListener("click", next);

shuffle();
render();
