const input = 'madam';

const reversed = input.split('').reverse().join('')
const isPalindrome = input === reversed

console.log(`Is "${input}" a palindrome?:  ${isPalindrome}`);