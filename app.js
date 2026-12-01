const animals = [
    "dog",
    "cat"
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

let stars = 0;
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

const playAgainButton =
    document.getElementById(
        "playAgainButton"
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
    stars = 0;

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
}

/* Generate question */

function generateQuestion()
{
    feedbackModal.classList.add(
        "hidden"
    );

    renderStars();

    const animal =
        randomItem(
            animals
        );

    const object =
        randomItem(
            objects
        );

    const colour =
        randomItem(
            colours
        );

    const preposition =
        randomItem(
            prepositions
        );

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

    const choices =
        new Set();

    choices.add(
        correctFilename
    );

    while (
        choices.size < 4
    )
    {
        choices.add(
            buildFilename(
                randomItem(
                    animals
                ),
                randomItem(
                    objects
                ),
                randomItem(
                    colours
                ),
                randomItem(
                    prepositions
                )
            )
        );
    }

    const shuffled =
        shuffle(
            [...choices]
        );

    images.forEach(
        (
            image,
            index
        ) =>
        {
            image.src =
                `assets/${shuffled[index]}`;

            image.onclick =
                () =>
                checkAnswer(
                    shuffled[index]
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

playAgainButton.addEventListener(
    "click",
    startGame
);