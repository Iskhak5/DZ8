// for( var index = 0; index < 10; index++){
//     console.log(index)
// }


// новый тема
// console.log(sum);

// function sayHello(name) {
//     console.log("Hello" + name);

// }

// sayHello(user)
// sayHello(123)
// sayHello(user2)
// sayHello()

// function sum(a, b){
//     var result = a + b
//     console.log(result);

// }

// sum(1, 3)

// function sum(a, b){

// }


// function sayHello(name) {
//     console.log("Hello" + name)

// }

// function sum(index) {
//     console.log(index + index);

// }

// function loop(cont, func) {
//     for (let index = 0; index < cont; index++) {
//         func(index)
//     }
// }

// loop(6, sayHello)

// var count = 1

// function counter() {
//     count++
// }

// counter()
// counter()
// counter()
// counter()

// console.log(count)

// console.log('name' * 3)

// Функция для нахождения максимального числа в массиве
function findMax(arr) {
    if (arr.length === 0) {
        return null; // на случай пустого массива
    }
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Примеры массивов
const array1 = [3, 7, 2, 9, 5];
const array2 = [-10, 0, 15, 8];
const array3 = [100, 50, 200, 150];

// Вызов функции и вывод результата
console.log(findMax(array1)); // 9
console.log(findMax(array2)); // 15
console.log(findMax(array3)); // 200