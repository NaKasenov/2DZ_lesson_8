function findMaxNumber(arr) {
    if (arr.length === 0) {
        return null;
    }
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        let currentNumber = arr[i];

        if (currentNumber > max) {
            max = currentNumber;
        }
    }
    return max;
}
const numbers1 = [5, 12, 9, 3, 25, 1];
const numbers2 = [100, 50, 200, 10];
const numbers3 = [-10, -5, -1, -20];
const emptyArray = [];

console.log("--- Результаты поиска максимального значения ---");

let result1 = findMaxNumber(numbers1);
console.log(`Массив: [${numbers1}], Максимальное: ${result1}`);

let result2 = findMaxNumber(numbers2);
console.log(`Массив: [${numbers2}], Максимальное: ${result2}`);

let result3 = findMaxNumber(numbers3);
console.log(`Массив: [${numbers3}], Максимальное: ${result3}`);

let result4 = findMaxNumber(emptyArray);
console.log(`Массив: [], Максимальное: ${result4} (Вернули null потому что массив пустой)`);