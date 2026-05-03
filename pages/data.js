const images = [
    {
        src: "../images/carrot.jpg",
        alt: "carrot"
    },
    {
        src: "../images/date.jpg",
        alt: "date"
    },
    {
        src: "../images/lemon.jpg",
        alt: "lemon"
    },
    {
        src: "../images/lettuce.jpg",
        alt: "lettuce"
    },
    {
        src: "../images/mushroom.jpg",
        alt: "mushroom"
    },
    {
        src: "../images/onion.jpg",
        alt: "onion"
    },
    {
        src: "../images/orange.jpg",
        alt: "orange"
    },
    {
        src: "../images/peach.jpg",
        alt: "peach"

    },
    {
        src: "../images/strawbbery.jpg",
        alt: "strawbbery"
    },
    {
        src: "../images/tomato.jpg",
        alt: "tomato"
    }
];

let cards = [...images, ...images];
cards.sort(x => Math.random() - Math.random());
