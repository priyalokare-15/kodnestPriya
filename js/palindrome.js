function isPalindrome(text) {
  // Step 1: Convert to lowercase
  let cleaned = text.toLowerCase();

  // Step 2: Remove non-alphanumeric characters
  cleaned = cleaned.replace(/[^a-z0-9]/g, '');

  // Step 3: Reverse the cleaned string
  const reversed = cleaned.split('').reverse().join('');

  // Step 4: Compare cleaned and reversed strings
  return cleaned === reversed;
}

// 🧪 Test cases
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
console.log(isPalindrome("No lemon, no melon")); // true
console.log(isPalindrome("Hello")); // false


