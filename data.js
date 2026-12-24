// Word lists: animals and their sounds, colors, shapes and numbers.
const AN = [
    ["cow", "Moooo!"],
    ["duck", "Quack, quack!"],
    ["pig", "Oink, oink!"],
    ["sheep", "Baaaa!"],
    ["cat", "Meow!"],
    ["frog", "Ribbit, ribbit!"],
  ],
  SEA = [
    ["fish", "Blub, blub!"],
    ["octopus", "Wiggle, wiggle!"],
    ["crab", "Snap, snap!"],
    ["turtle", "Paddle, paddle!"],
    ["whale", "Splash!"],
    ["starfish", "Twinkle, twinkle!"],
  ],
  COL = [
    ["red", "#e8344e"],
    ["blue", "#2f7de1"],
    ["yellow", "#ffc928"],
    ["green", "#3da544"],
    ["orange", "#ff8420"],
    ["purple", "#8a4fd0"],
    ["pink", "#ff86b3"],
  ],
  SH = {
    circle: '<circle cx="50" cy="50" r="40"/>',
    square: '<rect x="13" y="13" width="74" height="74" rx="4"/>',
    triangle: '<path d="M50 12L92 86H8Z"/>',
    star: '<path d="M50 6L63 36L95 39L71 61L78 93L50 76L22 93L29 61L5 39L37 36Z"/>',
    heart: '<path d="M50 90C10 62 6 44 8 32C12 10 40 8 50 28C60 8 88 10 92 32C94 44 90 62 50 90Z"/>',
  },
  NUM = ["", "One", "Two", "Three", "Four", "Five"];

const FRUIT = [
  ["apple", "Crunch, crunch!"],
  ["banana", "Peel, peel!"],
  ["orange", "So juicy!"],
  ["strawberry", "So sweet!"],
  ["watermelon", "Slurp, slurp!"],
  ["pear", "Yum, yum!"],
];
const FEELINGS = [
  ["happy", "Ha, ha, ha!"],
  ["sad", "Boo, hoo."],
  ["angry", "Grrrr!"],
  ["sleepy", "Yaaawn."],
  ["surprised", "Oh!"],
  ["silly", "Blah, blah, blah!"],
];
// Letter: [word, picture]
const ABC = {
  A: ["apple", "apple"],
  B: ["ball", "ball"],
  C: ["cat", "cat"],
  D: ["duck", "duck"],
  E: ["egg", "egg"],
  F: ["fish", "fish"],
  G: ["grapes", "grapes"],
  H: ["house", "house"],
  I: ["ice cream", "icecream"],
  J: ["jellyfish", "jellyfish"],
  K: ["kite", "kite"],
  L: ["leaf", "leaf"],
  M: ["mermaid", "mermaid"],
  N: ["nest", "nest"],
  O: ["octopus", "octopus"],
  P: ["pig", "pig"],
  Q: ["queen", "queen"],
  R: ["rainbow", "rainbow"],
  S: ["starfish", "starfish"],
  T: ["turtle", "turtle"],
  U: ["umbrella", "umbrella"],
  V: ["van", "van"],
  W: ["whale", "whale"],
  X: ["box", "box"],
  Y: ["yo-yo", "yoyo"],
  Z: ["zebra", "zebra"],
};
const letterLine = (c) => (c === "X" ? "X is at the end of box!" : `${c} is for ${ABC[c][0]}!`);
const NUMBERS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
