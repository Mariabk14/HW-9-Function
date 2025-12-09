function logItems(array) {
  for (let i = 0; i < array.length; i+= 1) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}

logItems(["Mango", "Poly", "Ajax"]);


function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(" ");
  return words.length * pricePerWord;
}
console.log(calculateEngravingPrice("Hello world", 10)); 


function findLongestWord(string) {
  const words = string.split(" ");
  let longestWord = words[0];

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}
console.log(findLongestWord("May the force be with you")); 

function formatString(string) {
  if (string.length <= 40) {
    return string;
  }
  return string.slice(0, 40) + "...";
}
console.log(formatString("Lorem ipsum dolor sit amet, consectetur adipiscing elit."));

function checkForSpam(message) {
  const normalizedMessage = message.toLowerCase();
  return (
    normalizedMessage.includes("spam") || normalizedMessage.includes("sale")
  );
}
let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("Введіть число");

  if (input === null) {
    break;
  }

  if (isNaN(input)) {
    alert("Було введено не число, попробуйте ще раз");
    continue;
  }

  numbers.push(Number(input));
}

if (numbers.length > 0) {
  for (const num of numbers) {
    total += num;
  }

  console.log(`Загальна сума чисел дорівнює ${total}`);
}
