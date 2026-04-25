// Section 01

// 1. Question: Reverse a string without using the built-in reverse() method.

function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("hello"));

// _____________________________________________________________________________

// 2. Question: Count the number of vowels in a given string.

function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("JavaScript")); // output: 3

// _____________________________________________________________________________

// 3. Question: Convert the first letter of each word in a sentence to uppercase.

function capitalizeWords(sentence) {
    let words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
        result.push(capitalized);
    }

    return result.join(" ");
}

console.log(capitalizeWords("javascript is awesome")); 
// // output: "Javascript Is Awesome"


// _____________________________________________________________________________

// 4. Question: Check if a string is a palindrome.

function isPalindrome(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    if (str === reversed) {
        return true;
    } else {
        return false;
    }
}

console.log(isPalindrome("madam")); // output: true
console.log(isPalindrome("hello")); // output: false

// _____________________________________________________________________________

// 5. Question: Find the sum of all positive numbers in an array.

function sumPositiveNumbers(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            sum += arr[i];
        }
    }

    return sum;
}

console.log(sumPositiveNumbers([2, -3, 4, 7, -1, 5])); 
// // output: 18

// _____________________________________________________________________________

// 6. Question: Find the index of the first occurrence of a specific element in an array.

function findFirstIndex(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; 
        }
    }

    return -1;
}

console.log(findFirstIndex([10, 20, 30, 20, 40], 20)); 
// // output: 1

// _____________________________________________________________________________

// 7. Question: Remove all duplicates from an array without built-in methods.

function removeDuplicates(arr) {
    let unique = [];

    for (let i = 0; i < arr.length; i++) {
        let isDuplicate = false;

        for (let j = 0; j < unique.length; j++) {
            if (arr[i] === unique[j]) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate) {
            unique[unique.length] = arr[i];
        }
    }

    return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
// output: [1, 2, 3, 4, 5]

// _____________________________________________________________________________

// 8. Question: Sort the array in ascending and descending without built-in methods.

function sortArray(arr) {
    let ascending = [...arr];
    let descending = [...arr];

    for (let i = 0; i < ascending.length; i++) {
        for (let j = 0; j < ascending.length - 1; j++) {
            if (ascending[j] > ascending[j + 1]) {
                let temp = ascending[j];
                ascending[j] = ascending[j + 1];
                ascending[j + 1] = temp;
            }
        }
    }

    for (let i = 0; i < descending.length; i++) {
        for (let j = 0; j < descending.length - 1; j++) {
            if (descending[j] < descending[j + 1]) {
                let temp = descending[j];
                descending[j] = descending[j + 1];
                descending[j + 1] = temp;
            }
        }
    }

    return {
        ascending: ascending,
        descending: descending
    };
}

console.log(sortArray([5, 2, 8, 1, 4]));

// output:
// {
//   ascending: [1, 2, 4, 5, 8],
//   descending: [8, 5, 4, 2, 1]
// }

// _____________________________________________________________________________

// 9. Question: Print all even numbers between 1 and 20 using a while loop.

let num = 1;

while (num <= 20) {
    if (num % 2 === 0) {
        console.log(num);
    }
    num++;
}

// Output:
// 2
// 4
// 6
// 8
// 10
// 12
// 14
// 16
// 18
// 20

// _____________________________________________________________________________

// 10. Question: Calculate the factorial of a number using a do-while loop.

function factorial(num) {
    let result = 1;
    let i = 1;

    do {
        result *= i;
        i++;
    } while (i <= num);

    return result;
}

console.log(factorial(5)); // output: 120

// _____________________________________________________________________________

// 11. Question: Iterate through the properties of an object using a for-in loop.

function printObjectProperties(obj) {
    for (let key in obj) {
        console.log(key + " : " + obj[key]);
    }
}

let student = {
    name: "Ali",
    age: 20,
    grade: "A"
};

printObjectProperties(student);

// Output:
// name : Ali
// age : 20
// grade : A

// _____________________________________________________________________________

// 12. Question: Loop through an array using a for-of loop and double each element.

function doubleArrayElements(arr) {
    let result = [];

    for (let value of arr) {
        result[result.length] = value * 2;
    }

    return result;
}

console.log(doubleArrayElements([1, 2, 3, 4, 5]));
// output: [2, 4, 6, 8, 10]

// _____________________________________________________________________________

// 13. Question: Check if a number is even or odd and return a corresponding message.

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return num + " is Even";
    } else {
        return num + " is Odd";
    }
}

console.log(checkEvenOdd(10)); // output: 10 is Even
console.log(checkEvenOdd(7));  // output: 7 is Odd

// _____________________________________________________________________________

// 14. Question: Find the maximum of three numbers using nested ternary operators.

function findMax(a, b, c) {
    return (a > b)
        ? (a > c ? a : c)
        : (b > c ? b : c);
}

console.log(findMax(10, 25, 15)); // output: 25
console.log(findMax(50, 20, 50)); // output: 50

// _____________________________________________________________________________

// 15. Question: Determine if a year is a leap year or not.

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return year + " is a Leap Year";
    } else {
        return year + " is not a Leap Year";
    }
}

console.log(isLeapYear(2024)); // output: 2024 is a Leap Year
console.log(isLeapYear(2023)); // output: 2023 is not a Leap Year

// _____________________________________________________________________________

// Section 02

// 1. Rewrite the following code using a ternary operator:
// let result;
// if (score >= 80) {
//     result = "Pass";
// } else {
//     result = "Fail";
// }

let result = (score >= 80) ? "Pass" : "Fail";

// _____________________________________________________________________________

// 2. How does the optional chaining operator (?.) work, and how can it be used to access nested properties of an object?
let user = {
    name: "Ali",
    address: {
        city: "Karachi"
    }
};

console.log(user?.address?.city); // Karachi
console.log(user?.contact?.phone); // undefined (safe access)

// _____________________________________________________________________________

// 3. Compare the for...in loop and the for...of loop in terms of their use cases and the types of values they iterate over.

let user1 = {
    name: "Ali",
    age: 20
};

for (let key in user1) {
    console.log(key, user1[key]);
}

let arr = [10, 20, 30];

for (let value of arr) {
    console.log(value);
}

// _____________________________________________________________________________

// 4. Define a function calculateAverage that takes an array of numbers as an argument and returns the average value.



function calculateAverage(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum / arr.length;
}

console.log(calculateAverage([10, 20, 30, 40])); 
// output: 25

// _____________________________________________________________________________

// 5. Explain the concept of "closures" in JavaScript and provide an example of their practical use.

// Inner function ko outer function ki scope ka access milta rehta hai.

function outerFunction() {
    let count = 0;

    function innerFunction() {
        count++;
        console.log(count);
    }

    return innerFunction;
}

const counter = outerFunction();

counter(); // 1
counter(); // 2
counter(); // 3


// _____________________________________________________________________________

// 6. Create an object named student with properties name, age, and grades. Add a method calculateAverage that calculates the average of the grades.

let student1 = {
    name: "Ali",
    age: 20,
    grades: [85, 90, 78, 92],

    calculateAverage: function () {
        let sum = 0;

        for (let i = 0; i < this.grades.length; i++) {
            sum += this.grades[i];
        }

        return sum / this.grades.length;
    }
};

// Example
console.log(student1.name); // Ali
console.log(student1.calculateAverage()); // output: average of grades
// _____________________________________________________________________________

// 7. How can you clone an object in JavaScript and also give one example each deep copy, shallow copy, and reference copy

// 1. Reference Copy
let obj1 = {
    name: "Ali"
};

let obj2 = obj1; // reference copy

obj2.name = "Ahmed";

console.log(obj1.name); // Ahmed

// 2. Shallow Copy

let obj3 = {
    name: "Ali",
    address: {
        city: "Karachi"
    }
};

let obj4 = { ...obj3 }; // shallow copy

obj4.name = "Ahmed";
obj4.address.city = "Lahore";

console.log(obj3.name); // Ali (safe)
console.log(obj3.address.city); // Lahore (affected)

// 3. Deep Copy

let obj5 = {
    name: "Ali",
    address: {
        city: "Karachi"
    }
};

let obj6 = JSON.parse(JSON.stringify(obj5)); // deep copy

obj6.address.city = "Lahore";

console.log(obj5.address.city); // Karachi (safe)
// _____________________________________________________________________________

// 8. Write a loop that iterates over an array of numbers and logs whether each number is even or odd, using a ternary operator.

let arr8 = [10, 15, 22, 33, 40];

for (let i = 0; i < arr8.length; i++) {
    let result8 = (arr8[i] % 2 === 0) ? "Even" : "Odd";
    console.log(arr8[i] + " is " + result8);
}

// _____________________________________________________________________________

// 9. Describe the differences between the for loop, while loop, and do...while loop in JavaScript. When might you use each?
// 1. for loop

for (let i = 0; i < 5; i++) {
    console.log(i);
}

// 2. while loop

let j = 0;

while (j < 5) {
    console.log(j);
    j++;
}

// do...while loop

let k = 0;

do {
    console.log(k);
    k++;
} while (k < 5);

// _____________________________________________________________________________

// 10. Provide an example of using optional chaining within a loop to access a potentially missing property of an object.

let users10 = [
    { name: "Ali", address: { city: "Karachi" } },
    { name: "Ahmed" }, // address missing
    { name: "Sara", address: { city: "Lahore" } },
    { name: "Zain" } // address missing
];

for (let i = 0; i < users10.length; i++) {
    console.log(users10[i].name + " lives in " + users10[i]?.address?.city);
}
// _____________________________________________________________________________

// 11. Write a for...in loop that iterates over the properties of an object and logs each property name and value.

let obj11 = {
    name: "Ali",
    age: 21,
    city: "Karachi",
    course: "Web Development"
};

for (let key11 in obj11) {
    console.log(key11 + " : " + obj11[key11]);
}
// _____________________________________________________________________________

// 12. Explain the use of the break and continue statements within loops. Provide scenarios where each might be used.

// 1. break statement

let arr12 = [10, 20, 30, 40, 50];

for (let i = 0; i < arr12.length; i++) {
    if (arr12[i] === 30) {
        break;
    }
    console.log(arr12[i]);
}

// 2. continue statement

let arr12b = [10, 15, 20, 25, 30];

for (let i = 0; i < arr12b.length; i++) {
    if (arr12b[i] === 20) {
        continue;
    }
    console.log(arr12b[i]);
}

// _____________________________________________________________________________

// 13. Write a function calculateTax that calculates and returns the tax amount based on a given income. Use a ternary operator to determine the tax rate.

function calculateTax13(income13) {
    let taxRate13 = (income13 > 50000) ? 0.2 : 0.1;
    let taxAmount13 = income13 * taxRate13;
    return taxAmount13;
}

// Example
console.log(calculateTax13(60000)); // 12000
console.log(calculateTax13(30000)); // 3000
// _____________________________________________________________________________

// 14. Create an object car with properties make, model, and a method startEngine that logs a message. Instantiate the object and call the method.
let car14 = {
    make: "Toyota",
    model: "Corolla",

    startEngine: function () {
        console.log(this.make + " " + this.model + " engine started!");
    }
};

// Call method
car14.startEngine();

// _____________________________________________________________________________

//  15. Explain the differences between regular functions and arrow functions in terms of scope, this binding, and their use as methods.

// 1. this binding difference

let obj15 = {
    name: "Ali",
    show: function () {
        console.log(this.name);
    }
};

obj15.show(); // Ali

// Arrow function:

let obj15b = {
    name: "Ali",
    show: () => {
        console.log(this.name);
    }
};

obj15b.show(); // undefined

// _____________________________________________________________________________

// Section 03

// 1. **Map Transformation:**
// Q: Given an array of integers, use the `map` method to square each element and return a new array with the squared values

function squareArray1(arr1) {
    let squaredArray1 = arr1.map(function (num1) {
        return num1 * num1;
    });

    return squaredArray1;
}

console.log(squareArray1([1, 2, 3, 4, 5]));
// output: [1, 4, 9, 16, 25]

// _____________________________________________________________________________

// 2. **Filter and Map Combination:**
// Q: Take an array of strings, filter out the ones with a length less than 5, and then capitalize the remaining strings using the `map` method.

function processStrings2(arr2) {
    let filtered2 = arr2.filter(function (str2) {
        return str2.length >= 5;
    });

    let capitalized2 = filtered2.map(function (str2) {
        return str2.toUpperCase();
    });

    return capitalized2;
}

console.log(processStrings2(["apple", "cat", "banana", "dog", "mango"]));
// output: ["APPLE", "BANANA", "MANGO"]

// _____________________________________________________________________________

// 3. **Sorting Objects:**
// Q: Given an array of objects with a 'price' property, use the `sort` method to arrange them in descending order based on their prices.

function sortByPrice3(items3) {
    let sorted3 = items3.sort(function (a3, b3) {
        return b3.price - a3.price;
    });

    return sorted3;
}

let products3 = [
    { name: "Phone", price: 500 },
    { name: "Laptop", price: 1200 },
    { name: "Headphones", price: 150 }
];

console.log(sortByPrice3(products3));

// output:
// [
//   { name: "Laptop", price: 1200 },
//   { name: "Phone", price: 500 },
//   { name: "Headphones", price: 150 }
// ]

// _____________________________________________________________________________

// 4. **Reduce for Aggregation:**
// Q: Use the `reduce` method to find the total sum of all even numbers in an array of integers.

function sumEvenNumbers4(arr4) {
    let total4 = arr4.reduce(function (acc4, num4) {
        if (num4 % 2 === 0) {
            return acc4 + num4;
        }
        return acc4;
    }, 0);

    return total4;
}

// Example
console.log(sumEvenNumbers4([1, 2, 3, 4, 5, 6, 7, 8]));
// output: 20  (2 + 4 + 6 + 8)
// _____________________________________________________________________________

// 5. **Find and Modify:**
// Q: Given an array of objects with 'id' properties, use the `find` method to locate an object with a specific 'id' and update its 'status' property to 'completed'.

function updateStatus5(arr5, targetId5) {
    let obj5 = arr5.find(function (item5) {
        return item5.id === targetId5;
    });

    if (obj5) {
        obj5.status = "completed";
    }

    return arr5;
}

let tasks5 = [
    { id: 1, task: "Homework", status: "pending" },
    { id: 2, task: "Project", status: "pending" },
    { id: 3, task: "Exam", status: "pending" }
];

console.log(updateStatus5(tasks5, 2));

// output:
// [
//   { id: 1, task: "Homework", status: "pending" },
//   { id: 2, task: "Project", status: "completed" },
//   { id: 3, task: "Exam", status: "pending" }
// ]

// _____________________________________________________________________________

// 6. **Chaining Methods:**
// Q: Create a chain of array methods to find the average of all positive numbers in an array of mixed integers and return the result rounded to two decimal places.

function averagePositive6(arr6) {
    let result6 = arr6
        .filter(function (num6) {
            return num6 > 0;
        })
        .reduce(function (acc6, num6, _, arrCopy6) {
            return acc6 + num6 / arrCopy6.length;
        }, 0)
        .toFixed(2);

    return Number(result6);
}

console.log(averagePositive6([10, -5, 20, 0, 30, -2]));
// output: 20.00  ((10 + 20 + 30) / 3 = 20)

// _____________________________________________________________________________

// 7. **Conditional Filtering:**
// Q: Implement a function that takes an array of objects with 'age' properties and returns an array of those who are adults (age 18 and above) using the `filter` method.

function getAdults7(arr7) {
    let adults7 = arr7.filter(function (person7) {
        return person7.age >= 18;
    });

    return adults7;
}

let people7 = [
    { name: "Ali", age: 16 },
    { name: "Ahmed", age: 20 },
    { name: "Sara", age: 18 },
    { name: "Zain", age: 15 }
];

console.log(getAdults7(people7));

// output:
// [
//   { name: "Ahmed", age: 20 },
//   { name: "Sara", age: 18 }
// ]
// _____________________________________________________________________________

// 8. **Advanced Sorting:**
// Q: Sort an array of strings based on their lengths in ascending order. If two strings have the same length, maintain their relative order in the sorted array.

function sortByLength8(arr8) {
    let result8 = arr8.slice().sort(function (a8, b8) {
        return a8.length - b8.length;
    });

    return result8;
}

// Example
let words8 = ["apple", "cat", "banana", "dog", "kiwi", "hi"];

console.log(sortByLength8(words8));

// output:
// ["hi", "cat", "dog", "kiwi", "apple", "banana"]
// _____________________________________________________________________________

// 9. **Nested Array Operations:**
// Q: Given an array of arrays containing numbers, use a combination of array methods to flatten the structure and then calculate the sum of all the numbers.

function sumNestedArray9(arr9) {
    let sum9 = arr9
        .flat()
        .reduce(function (acc9, num9) {
            return acc9 + num9;
        }, 0);

    return sum9;
}

// Example
let numbers9 = [
    [1, 2, 3],
    [4, 5],
    [6, 7, 8]
];

console.log(sumNestedArray9(numbers9));
// output: 36

// _____________________________________________________________________________

// 10. **Error Handling with Find:**
// Q: Modify the `find` method to handle the scenario where the desired element is not found, returning a custom default object instead.

function findItem10(arr10, targetId10) {
    let result10 = arr10.find(function (item10) {
        return item10.id === targetId10;
    });

    // if not found, return default object
    return result10 ? result10 : { id: -1, message: "Item not found" };
}

// Example
let data10 = [
    { id: 1, name: "Book" },
    { id: 2, name: "Pen" },
    { id: 3, name: "Notebook" }
];

console.log(findItem10(data10, 2));
// output: { id: 2, name: "Pen" }

console.log(findItem10(data10, 5));
// output: { id: -1, message: "Item not found" }

// _____________________________________________________________________________

// 11. **Map Method:**
// Q: How does the `map` method work in JavaScript, and can you provide an example of when you might use it to manipulate an array of objects?

function transformStudents11(arr11) {
    let result11 = arr11.map(function (student11) {
        return {
            name: student11.name.toUpperCase(),
            age: student11.age
        };
    });

    return result11;
}

// Example
let students11 = [
    { name: "Ali", age: 20 },
    { name: "Sara", age: 22 },
    { name: "Ahmed", age: 19 }
];

console.log(transformStudents11(students11));

// _____________________________________________________________________________

// 12. **Filter Method:**
// Q: Explain the purpose of the `filter` method. Provide an example where you use `filter` to extract elements from an array based on a specific condition.

function getEvenNumbers12(arr12) {
    let result12 = arr12.filter(function (num12) {
        return num12 % 2 === 0;
    });

    return result12;
}

// Example
let numbers12 = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(getEvenNumbers12(numbers12));
// output: [2, 4, 6, 8]

// _____________________________________________________________________________

// 13. **Sort Method:**
// Q: Discuss the default behavior of the `sort` method for strings and numbers. How would you use a custom comparison function to sort an array of objects by a specific property?

let arr13a = ["banana", "apple", "mango"];

arr13a.sort();

console.log(arr13a);
// output: ["apple", "banana", "mango"]

// _____________________________________________________________________________

// 14. **Reduce Method:**
// Q: Describe the purpose of the `reduce` method and provide an example where you use it to compute a single value from an array of numbers.

function sumArray14(arr14) {
    let result14 = arr14.reduce(function (acc14, num14) {
        return acc14 + num14;
    }, 0);

    return result14;
}

// Example
let numbers14 = [10, 20, 30, 40];

console.log(sumArray14(numbers14));
// output: 100

// _____________________________________________________________________________

// 15. **Find Method:**
// Q: How does the `find` method differ from `filter`? Give an example of a scenario where using `find` is more appropriate than `filter`.

function findUser15(arr15) {
    return arr15.find(function (user15) {
        return user15.id === 2;
    });
}

let users15 = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Sara" },
    { id: 3, name: "Ahmed" }
];

console.log(findUser15(users15));
// output: { id: 2, name: "Sara" }

// _____________________________________________________________________________

// 16. **Combining Methods:**
// Q: Create a chain of array methods (`map`, `filter`, `reduce`, etc.) to transform an array of strings into a single concatenated string with a specific condition.

function processStrings16(arr16) {
    let result16 = arr16
        .filter(function (str16) {
            return str16.length >= 4; // condition
        })
        .map(function (str16) {
            return str16.toUpperCase(); // transform
        })
        .reduce(function (acc16, str16) {
            return acc16 + " " + str16; // concatenate
        });

    return result16.trim();
}

let words16 = ["cat", "lion", "tiger", "dog", "elephant"];

console.log(processStrings16(words16));
// output: "LION TIGER ELEPHANT"


// // _____________________________________________________________________________

// 17. **Callback Functions:**
// Q: Explain the concept of callback functions in the context of array methods. Provide an example of using a callback function with the `map` method.

function doubleNumbers17(arr17) {
    function callback17(num17) {
        return num17 * 2;
    }

    let result17 = arr17.map(callback17);

    return result17;
}

let numbers17 = [1, 2, 3, 4];

console.log(doubleNumbers17(numbers17));
// output: [2, 4, 6, 8]

// _____________________________________________________________________________

// 18. **Error Handling:**
// Q: How would you handle potential errors when using array methods like `find` or `reduce`? Provide an example of error handling in such a scenario.

// 1. find()

function findUser18(arr18, id18) {
    try {
        if (!Array.isArray(arr18)) {
            throw new Error("Invalid array input");
        }

        let user18 = arr18.find(function (item18) {
            return item18.id === id18;
        });

        if (!user18) {
            return { message18: "User not found" };
        }

        return user18;

    } catch (error18) {
        return { error18: error18.message };
    }
}

let users18 = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Sara" }
];

console.log(findUser18(users18, 3));

// 2. reduce()

function sumArray18(arr18b) {
    try {
        if (!Array.isArray(arr18b)) {
            throw new Error("Invalid input");
        }

        let result18b = arr18b.reduce(function (acc18b, num18b) {
            if (typeof num18b !== "number") {
                throw new Error("Array contains non-numeric value");
            }
            return acc18b + num18b;
        }, 0);

        return result18b;

    } catch (error18b) {
        return { error18b: error18b.message };
    }
}

console.log(sumArray18([10, 20, 30]));
// output: 60

// _____________________________________________________________________________

// 19. **Immutable Operations:**
// Q: Discuss the importance of immutability when working with array methods. Demonstrate how you would perform immutable operations using methods like `map` or `filter`.

// Immutability kya hoti hai?

// Immutability ka matlab hai original data ko change na karna.
// Instead, hum naya array ya object create karte hain.

// map()

function updatePrices19(arr19) {
    let newArr19 = arr19.map(function (item19) {
        return {
            name19: item19.name19,
            price19: item19.price19 * 2
        };
    });

    return newArr19;
}

let products19 = [
    { name19: "Pen", price19: 10 },
    { name19: "Book", price19: 50 }
];

console.log(updatePrices19(products19));
console.log(products19); // original unchanged

// filter()

function removeExpensive19(arr19b) {
    let result19b = arr19b.filter(function (item19b) {
        return item19b.price19b <= 20;
    });

    return result19b;
}

let items19b = [
    { name19b: "Pen", price19b: 10 },
    { name19b: "Book", price19b: 50 }
];

console.log(removeExpensive19(items19b));
console.log(items19b); // original unchanged

// _____________________________________________________________________________

// 20. **Performance Considerations:**
// Q: Compare the performance implications of using `map` versus `forEach`. In what scenarios would you prefer one over the other, and why?

// 1. map() method

let arr20a = [1, 2, 3];

let result20a = arr20a.map(function (num20a) {
    return num20a * 2;
});

console.log(result20a);
// output: [2, 4, 6]

// 2. forEach()

let arr20b = [1, 2, 3];

arr20b.forEach(function (num20b) {
    console.log(num20b * 2);
});

// output:
// 2
// 4
// 6

// _____________________________________________________________________________
