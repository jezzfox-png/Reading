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

let correctFilename = "";

const sentence =
    document.getElementById(
        "sentence"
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

function buildFilename(
    animal,
    object,
    colour
)
{
    return `${animal}_in_${object}_${colour}.png`;
}

function buildSentence(
    animal,
    object,
    colour
)
{
    const animalArticle =
        randomAnimalArticle();

    const objectArticle =
        randomObjectArticle();

    return `${animalArticle} ${colour} ${animal} is in ${objectArticle} ${object}.`;
}

function generateQuestion()
{
    feedbackModal.classList.add(
        "hidden"
    );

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

    correctFilename =
        buildFilename(
            animal,
            object,
            colour
        );

    sentence.textContent =
        buildSentence(
            animal,
            object,
            colour
        );

    const choicesSet =
        new Set();

    choicesSet.add(
        correctFilename
    );

    while (
        choicesSet.size < 4
    )
    {
        choicesSet.add(
            buildFilename(
                randomItem(
                    animals
                ),
                randomItem(
                    objects
                ),
                randomItem(
                    colours
                )
            )
        );
    }

    const choices =
        shuffle(
            [
                ...choicesSet
            ]
        );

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
        feedbackText.textContent =
            "✨ Well Done! ✨";

        feedbackText.className =
            "correct";

        setTimeout(
            () =>
            {
                generateQuestion();
            },
            2500
        );
    }
    else
    {
        feedbackText.textContent =
            "Try Again";

        feedbackText.className =
            "incorrect";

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

generateQuestion();