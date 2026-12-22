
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
function lengthOfLongestSubstringTwoDistinct(s) {
  const count = new Map();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    count.set(char, (count.get(char) || 0) + 1);

    while (count.size > 2) {
      const leftChar = s[left];
      count.set(leftChar, count.get(leftChar) - 1);
      if (count.get(leftChar) === 0) {
        count.delete(leftChar);
      }
      left++;
    }

    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}
console.log(lengthOfLongestSubstringTwoDistinct("ccaabbb"));

// 3. Longest Substring with At Most K Distinct Characters
function lengthOfLongestSubstringKDistinct(s, k) {
  let left = 0, best = 0;
  const freq = new Map();

  for (let right = 0; right < s.length; right++) {
    freq.set(s[right], (freq.get(s[right]) || 0) + 1);

    while (freq.size > k) {
      const c = s[left++];
      freq.set(c, freq.get(c) - 1);
      if (freq.get(c) === 0) freq.delete(c);
    }

    best = Math.max(best, right - left + 1);
  }

  return best;
}
console.log(lengthOfLongestSubstringKDistinct("aabacbebebe"));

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