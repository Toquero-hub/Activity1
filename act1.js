const inputString = prompt("Enter a string:");
function isPalindrome(str) {
    str = str.toLowerCase();
    const reversedStr = str.split('').reverse().join('');
    return str === reversedStr;
        }
    if (isPalindrome(inputString)) {
        console.log("Palindrome");
    } else {
        console.log("Not a palindrome");
    }