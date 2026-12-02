const animals = [
    "dog",
    "cat",
    "frog"
];

const colours = [
    "red",
    "green",
    "blue"
];

const objects = [
    "box",
    "hat"
];

const prepositions = [
    "in",
    "on"
];

const TARGET_STARS = 5;

const BRONZE = 1;
const SILVER = 2;
const GOLD = 3;

let round = BRONZE;

let stars = 0;

let questionIndex = 0;

let roundQuestions = [];

let correctFilename = "";


/* Screens */

const startScreen =
    document.getElementById(
        "startScreen"
    );

const rewardScreen =
    document.getElementById(
        "rewardScreen"
    );

const gameScreen =
    document.getElementById(
        "gameScreen"
    );

/* Buttons */

const goButton =
    document.getElementById(
        "goButton"
    );

const rewardDog =
    document.getElementById(
        "rewardDog"
    );

/* UI */

const sentence =
    document.getElementById(
        "sentence"
    );

const starsDisplay =
    document.getElementById(
        "stars"
    );

const feedbackModal =
    document.getElementById(
        "feedbackModal"
    );

const feedbackText =
    document.getElementById(
        "feedbackText"
    );

const rewardMedal =
    document.getElementById(
        "rewardMedal"
    );

const images =
    document.querySelectorAll(
        ".choice"
    );

/* Helpers */

function randomItem(list)
{
    return list[
        Math.floor(
            Math.random() *
            list.length
        )
    ];
}

function shuffle(array)
{
    for (
        let i = array.length - 1;
        i > 0;
        i--
    )
    {
        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );

        [
            array[i],
            array[j]
        ] =
        [
            array[j],
            array[i]
        ];
    }

    return array;
}

function buildBalancedPool(
    values,
    count
)
{
    const pool = [];

    while (
        pool.length < count
    )
    {
        const cycle =
            shuffle(
                [...values]
            );

        pool.push(
            ...cycle
        );
    }

    return pool.slice(
        0,
        count
    );
}

function buildRound()
{
    const animalPool =
        buildBalancedPool(
            animals,
            TARGET_STARS
        );

    const colourPool =
        buildBalancedPool(
            colours,
            TARGET_STARS
        );

    const objectPool =
        buildBalancedPool(
            objects,
            TARGET_STARS
        );

    const prepositionPool =
        buildBalancedPool(
            prepositions,
            TARGET_STARS
        );

    roundQuestions = [];

    if (
        round === BRONZE
    )
    {
        for (
            let i = 0;
            i < TARGET_STARS;
            i++
        )
        {
            roundQuestions.push(
                {
                    animal:
                        animalPool[i],

                    colour:
                        colourPool[i],

                    object:
                        objectPool[i],

                    preposition:
                        prepositionPool[i]
                }
            );
        }
    }

    else if (
        round === SILVER
    )
    {
        const fixedVariables =
            shuffle(
                [
                    "animal",
                    "colour",
                    "object",
                    "preposition"
                ]
            );

        fixedVariables.push(
            randomItem(
                [
                    "animal",
                    "colour",
                    "object",
                    "preposition"
                ]
            )
        );

        for (
            let i = 0;
            i < TARGET_STARS;
            i++
        )
        {
            roundQuestions.push(
                {
                    animal:
                        animalPool[i],

                    colour:
                        colourPool[i],

                    object:
                        objectPool[i],

                    preposition:
                        prepositionPool[i],

                    fixed:
                        fixedVariables[i]
                }
            );
        }
    }

    else
    {
        for (
            let i = 0;
            i < TARGET_STARS;
            i++
        )
        {
            roundQuestions.push(
                {
                    animal:
                        animalPool[i],

                    colour:
                        colourPool[i],

                    object:
                        objectPool[i],

                    preposition:
                        prepositionPool[i]
                }
            );
        }
    }
}

function randomAnimalArticle()
{
    return Math.random() < 0.5
        ? "The"
        : "A";
}

function randomObjectArticle()
{
    return Math.random() < 0.5
        ? "the"
        : "a";
}

/* Stars */

function buildStarMarkup()
{
    let output = "";

    for (
        let i = 0;
        i < TARGET_STARS;
        i++
    )
    {
        output +=
            i < stars
            ? '<span class="goldStar">⭐</span>'
            : '<span class="greyStar">⭐</span>';
    }

    return output;
}

function renderStars()
{
    starsDisplay.innerHTML =
        buildStarMarkup();
}

/* Asset filenames */

function buildFilename(
    animal,
    object,
    colour,
    preposition
)
{
    return `${animal}_${preposition}_${object}_${colour}.png`;
}

/* Sentence */

function buildSentence(
    animal,
    object,
    colour,
    preposition
)
{
    return `${randomAnimalArticle()} ${colour} ${animal} is ${preposition} ${randomObjectArticle()} ${object}.`;
}

/* Game flow */

function startGame()
{
    round = BRONZE;

    stars = 0;

    questionIndex = 0;

    buildRound();

    renderStars();

    startScreen.classList.add(
        "hidden"
    );

    rewardScreen.classList.add(
        "hidden"
    );

    gameScreen.classList.remove(
        "hidden"
    );

    generateQuestion();
}

function showRewardScreen()
{
    feedbackModal.classList.add(
        "hidden"
    );

    gameScreen.classList.add(
        "hidden"
    );

    rewardScreen.classList.remove(
        "hidden"
    );

    if (round === BRONZE)
    {
        rewardMedal.textContent =
            "🥉";
    }
    else if (
        round === SILVER
    )
    {
        rewardMedal.textContent =
            "🥈";
    }
    else
    {
        rewardMedal.textContent =
            "🥇";
    }
}


function bronzeChoices(
    animal,
    colour,
    object,
    preposition
)
{
    const correct =
        buildFilename(
            animal,
            object,
            colour,
            preposition
        );

    const wrongAnimal =
        animals.find(
            a =>
                a !== animal
        );

    const wrongObject =
        objects.find(
            o =>
                o !== object
        );

    const wrongPosition =
        prepositions.find(
            p =>
                p !== preposition
        );

    const wrongColours =
        colours.filter(
            c =>
                c !== colour
        );

        const otherAnimals =
    animals.filter(
        a => a !== animal
    );

return shuffle(
    [
        correct,

        buildFilename(
            otherAnimals[0],
            wrongObject,
            wrongColours[0],
            wrongPosition
        ),

        buildFilename(
            otherAnimals[1],
            wrongObject,
            wrongColours[1],
            wrongPosition
        ),

        buildFilename(
            otherAnimals[0],
            wrongObject,
            wrongColours[1],
            wrongPosition
        )
    ]
);
}

function silverChoices(
    question
)
{
    const {
        animal,
        colour,
        object,
        preposition,
        fixed
    } = question;

    const correct =
        buildFilename(
            animal,
            object,
            colour,
            preposition
        );

    let choices =
        [correct];

    while (
        choices.length < 4
    )
    {
        const candidate =
            {
                animal:
                    randomItem(
                        animals
                    ),

                colour:
                    randomItem(
                        colours
                    ),

                object:
                    randomItem(
                        objects
                    ),

                preposition:
                    randomItem(
                        prepositions
                    )
            };

        candidate[
            fixed
        ] =
            question[
                fixed
            ];

        const filename =
            buildFilename(
                candidate.animal,
                candidate.object,
                candidate.colour,
                candidate.preposition
            );

        if (
            !choices.includes(
                filename
            )
        )
        {
            choices.push(
                filename
            );
        }
    }

    return shuffle(
        choices
    );
}

function goldChoices(
    animal,
    colour
)
{
    const choices =
        [];

    for (
        const position of prepositions
    )
    {
        for (
            const object of objects
        )
        {
            choices.push(
                buildFilename(
                    animal,
                    object,
                    colour,
                    position
                )
            );
        }
    }

    return shuffle(
        choices
    );
}


/* Generate question */


function generateQuestion()
{
    feedbackModal.classList.add(
        "hidden"
    );

    renderStars();

    const question =
        roundQuestions[
            questionIndex
        ];

    const {
        animal,
        colour,
        object,
        preposition
    } = question;

    correctFilename =
        buildFilename(
            animal,
            object,
            colour,
            preposition
        );

    sentence.textContent =
        buildSentence(
            animal,
            object,
            colour,
            preposition
        );

    let choices;

    if (
        round === BRONZE
    )
    {
        choices =
            bronzeChoices(
                animal,
                colour,
                object,
                preposition
            );
    }

    else if (
        round === SILVER
    )
    {
        choices =
            silverChoices(
                question
            );
    }

    else
    {
        choices =
            goldChoices(
                animal,
                colour
            );
    }

    images.forEach(
        (
            image,
            index
        ) =>
        {
            image.src =
                `assets/${choices[index]}`;

            image.onclick =
                () =>
                checkAnswer(
                    choices[index]
                );
        }
    );
}

/* Check answers */

function checkAnswer(
    selected
)
{
    feedbackModal.classList.remove(
        "hidden"
    );

    if (
        selected ===
        correctFilename
    )
    {
        stars++;

        feedbackText.className =
            "correct";

        feedbackText.innerHTML =
            buildStarMarkup();

        setTimeout(
            () =>
            {
                questionIndex++;

if (
    stars >= TARGET_STARS
)
{
    showRewardScreen();
}
else
{
    generateQuestion();
}
            },
            2500
        );
    }
    else
    {
        feedbackText.className =
            "incorrect";

        feedbackText.textContent =
            "🤪";

        setTimeout(
            () =>
            {
                feedbackModal.classList.add(
                    "hidden"
                );
            },
            2000
        );
    }
}

/* Button events */

goButton.addEventListener(
    "click",
    startGame
);

function advanceAfterReward()
{
    rewardScreen.classList.add(
        "hidden"
    );

    if (
        round < GOLD
    )
    {
        round++;

        stars = 0;

        questionIndex = 0;

        buildRound();

        gameScreen.classList.remove(
            "hidden"
        );

        generateQuestion();
    }
    else
    {
        round = BRONZE;

        stars = 0;

        questionIndex = 0;

        startScreen.classList.remove(
            "hidden"
        );
    }
}

rewardDog.addEventListener(
    "click",
    advanceAfterReward
);

rewardMedal.addEventListener(
    "click",
    advanceAfterReward
);