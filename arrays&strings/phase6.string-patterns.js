
// Arrays & strings - file by CodeWithNishchal

// **********************************************
// 1: Sliding Window — Longest Substring Problems
// **********************************************

// 1. Longest Substring Without Repeating Characters
var lengthOfLongestSubstring = function (s) {
  let sub = [];
  s = Array.from(s);
  let max = 0;
  for (let i = 0; i < s.length; i++) {
    while (sub.includes(s[i])) {
      sub.shift();
    }
    sub.push(s[i]);
    max = Math.max(max, sub.length);
  }
  return max;
};
console.log(lengthOfLongestSubstring("abcabcbb"));

// 2. Longest Substring with At Most Two Distinct Characters
// 3. Longest Substring with At Most K Distinct Characters
// 4. Longest Repeating Character Replacement
// 5. Max Consecutive Ones III

// ********************************************
// 2: Sliding Window — Minimum Window Substring
// ********************************************

// 6. Minimum Window Substring
// 7. Minimum Window with All Characters of Pattern
// 8. Smallest Range Covering Elements from K Lists

// **********************************
// 3: Anagram / Permutation in String
// **********************************

// 9. Permutation in String
// 10. Find All Anagrams in a String
// 11. Group Anagrams
// 12. Valid Anagram
// 13. Check if Two Strings are K-Anagrams

// **********************************
// 4: Two Pointers — Palindrome Check
// **********************************

// 14. Valid Palindrome
// 15. Valid Palindrome II
// 16. Longest Palindromic Substring
// 17. Palindromic Substrings
// 18. Shortest Palindrome

// ********************************************
// 5: Two Pointers — Reverse Words / Characters
// ********************************************

// 19. Reverse String
// 20. Reverse String II
// 21. Reverse Words in a String
// 22. Reverse Words in a String III
// 23. Rotate String

// *********************
// 6: String Compression
// *********************

// 24. String Compression
// 25. Count and Say
// 26. Run Length Encoding
// 27. Encode and Decode Strings

// *************************
// 7: Pattern Matching — KMP
// *************************

// 28. Find the Index of the First Occurrence in a String
// 29. Repeated Substring Pattern
// 30. Shortest Palindrome
// 31. String Matching in an Array

// ********************************
// 8: Pattern Matching — Rabin Karp
// ********************************

// 32. Repeated DNA Sequences
// 33. Longest Duplicate Substring
// 34. Rabin Karp Pattern Search
// 35. Find All Good Strings

// *********************************
// 9: Pattern Matching — Z Algorithm
// *********************************

// 36. Pattern Searching using Z-algorithm
// 37. Minimum Characters to Add for Palindrome
// 38. Number of Occurrences of Pattern in Text