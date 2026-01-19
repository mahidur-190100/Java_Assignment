// Function 1: Reverse a String
function reverseString(str) {
    var reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed = reversed + str[i];
    }
    return reversed;
}

// Function 2: Count Vowels in a String
function countVowels(str) {
    var count = 0;
    var lowerStr = str.toLowerCase();
    for (var i = 0; i < lowerStr.length; i++) {
        var currentChar = lowerStr[i];
        if (currentChar === 'a' || currentChar === 'e' || currentChar === 'i' || 
            currentChar === 'o' || currentChar === 'u') {
            count = count + 1;
        }
    }
    return count;
}

// Function 3: Check for Palindrome
function isPalindrome(str) {
    var cleanStr = "";
    for (var i = 0; i < str.length; i++) {
        var char = str[i].toLowerCase();
        if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
            cleanStr = cleanStr + char;
        }
    }
    
    var start = 0;
    var end = cleanStr.length - 1;
    while (start < end) {
        if (cleanStr[start] !== cleanStr[end]) {
            return false;
        }
        start = start + 1;
        end = end - 1;
    }
    return true;
}

// Function 4: Find the Maximum Number
function findMaxNumber(arr) {
    if (arr.length === 0) {
        return "Array is empty";
    }
    var max = arr[0];
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Function 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
    var result = [];
    for (var i = 0; i < arr.length; i++) {
        var current = arr[i];
        var found = false;
        for (var j = 0; j < result.length; j++) {
            if (result[j] === current) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = current;
        }
    }
    return result;
}


// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    return sum;
}

// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
    var evenNumbers = [];
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers[evenNumbers.length] = arr[i];
        }
    }
    return evenNumbers;
}

// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
    var result = "";
    var words = str.split(" ");
    for (var i = 0; i < words.length; i++) {
        var word = words[i];
        if (word.length > 0) {
            var firstChar = word[0].toUpperCase();
            var restOfWord = word.substring(1);
            result = result + firstChar + restOfWord;
        }
        if (i < words.length - 1) {
            result = result + " ";
        }
    }
    return result;
}

// Problem 9: Find the Factorial of a Number
function factorial(n) {
    if (n < 0) {
        return "Error: Factorial not defined for negative numbers";
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    var result = 1;
    for (var i = 2; i <= n; i++) {
        result = result * i;
    }
    return result;
}

// Problem 10: PingPong Challenge
function pingPong() {
    var output = "";
    for (var i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            output = output + "PingPong";
        } else if (i % 3 === 0) {
            output = output + "Ping";
        } else if (i % 5 === 0) {
            output = output + "Pong";
        } else {
            output = output + i;
        }
        if (i < 20) {
            output = output + ", ";
        }
    }
    return output;
}

// Test all functions

// console.log(pingPong());

// Test all functions
console.log("Problem 1 - Reverse 'hello':", reverseString("hello"));
console.log("Problem 2 - Count vowels in 'programming':", countVowels("programming"));
console.log("Problem 3 - Is 'madam' palindrome?:", isPalindrome("madam"));
console.log("Problem 3 - Is 'hello' palindrome?:", isPalindrome("hello"));
console.log("Problem 4 - Max in [5, 1, 9, 3]:", findMaxNumber([5, 1, 9, 3]));
console.log("Problem 5 - Remove duplicates [1,2,2,3,4,4]:", removeDuplicates([1, 2, 2, 3, 4, 4]));
console.log("Problem 6 - Sum [1,2,3,4]:", sumArray([1, 2, 3, 4]));
console.log("Problem 7 - Even numbers [1,2,3,4,5,6]:", findEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("Problem 8 - Capitalize 'hello world':", capitalizeWords("hello world"));
console.log("Problem 9 - Factorial of 5:", factorial(5));
console.log("Problem 10 - PingPong:");