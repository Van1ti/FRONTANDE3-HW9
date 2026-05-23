// function logItems(array) {
//   for (let i = 0; i < array.length; i++) {
//     console.log(`${i + 1} - ${array[i]}`);
//   }
// }

// logItems(['Mango', 'Poly', 'Ajax']);


//2
// function calculateEngravingPrice(message, pricePerWord) {
//   const words = message.split(' ');
//   return words.length * pricePerWord;
// }

// console.log(calculateEngravingPrice('JavaScript is awesome', 10));


//3

// function findLongestWord(string) {
//   const words = string.split(' ');
//   let longestWord = '';

//   for (const word of words) {
//     if (word.length > longestWord.length) {
//       longestWord = word;
//     }
//   }

//   return longestWord;
// }

// console.log(findLongestWord('The quick brown fox jumped'));


//4

// function formatString(string) {
//   if (string.length <= 40) {
//     return string;
//   }

//   return string.slice(0, 40) + '...';
// }

// console.log(formatString('Hello World'));


//5

// function checkForSpam(message) {
//   const lowerCaseMessage = message.toLowerCase();

//   return (
//     lowerCaseMessage.includes('spam') ||
//     lowerCaseMessage.includes('sale')
//   );
// }

// console.log(checkForSpam('Latest technology news'));
// console.log(checkForSpam('Get best SALE offers now!'));


//6
// let input;
// const numbers = [];
// let total = 0;

// while (true) {
//   input = prompt('Введіть число');

//   if (input === null) {
//     break;
//   }

//   const number = Number(input);

//   if (isNaN(number)) {
//     alert('Було введено не число, попробуйте ще раз');
//     continue;
//   }

//   numbers.push(number);
// }

// if (numbers.length > 0) {
//   for (const number of numbers) {
//     total += number;
//   }

//   console.log(`Загальна сума чисел: ${total}`);
// }


//7

// const logins = ['Mango', 'Poly', 'Ajax', 'Lux', 'Jay', 'Kong'];

// function isLoginValid(login) {
//   return login.length >= 4 && login.length <= 16;
// }

// function isLoginUnique(allLogins, login) {
//   return !allLogins.includes(login);
// }

// function addLogin(allLogins, login) {
//   if (!isLoginValid(login)) {
//     return 'Помилка! Логін повинен бути від 4 до 16 символів';
//   }

//   if (!isLoginUnique(allLogins, login)) {
//     return 'Такий логін використовується!';
//   }

//   allLogins.push(login);
//   return 'Логін успішно доданий!';
// }

// console.log(addLogin(logins, 'Ajax'));
// console.log(addLogin(logins, 'NewUser'));
// console.log(logins);