# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Data Structure Solutions

Explore various data structure implementations:

*   [LFU Cache Implementation](./src/data-structure-solution/lfu-cache.js): An implementation of a Least Frequently Used (LFU) cache.
*   [LRU Cache Implementation](./src/data-structure-solution/lru-cache.js): An implementation of a Least Recently Used (LRU) cache.

## Node Utility Functions

A collection of helpful utility functions for Node.js:

*   [Currying](./src/node-utility-functions/currying.js): Demonstrates the currying technique in JavaScript.
*   [Custom Bind and Call](./src/node-utility-functions/custom_bind_call.js): Custom implementations of `bind` and `call` methods.
*   [Debounce Function](./src/node-utility-functions/debounce.js): A debounce function to limit the rate of function calls.
*   [Deep Clone](./src/node-utility-functions/deepClone.js): A function to create a deep copy of an object or array.
*   [Flatten Array](./src/node-utility-functions/flattenArr.js): A function to flatten a nested array.
*   [Job Scheduler](./src/node-utility-functions/job_schedular.js): A basic job scheduler implementation.
*   [Memoization](./src/node-utility-functions/memoise.js): Demonstrates memoization for optimizing function calls.
*   [Custom Event Emitter](./src/node-utility-functions/myEventEmitter.js): A custom implementation of an event emitter.
*   [Polyfill Examples](./src/node-utility-functions/polyfill.js): Examples of JavaScript polyfills.
*   [Instanceof Polyfill](./src/node-utility-functions/polyfillForInstanceof.js): A polyfill for the `instanceof` operator.
*   [New Operator Polyfill](./src/node-utility-functions/polyfillForNew.js): A polyfill for the `new` operator.
*   [Retry Logic with Exponential Backoff](./src/node-utility-functions/retryLogicWithexponantialbackoff.js): Implementation of retry logic with exponential backoff.
*   [SetTimeout Implementation](./src/node-utility-functions/settimeout.js): An example related to `setTimeout`.
*   [Throttle Function](./src/node-utility-functions/throttle.js): A throttle function to limit the rate of function calls.

## String and Array Questions

Solutions to common string and array manipulation problems:

*   [String and Array Questions](./src/string-array/string-arr-ques.js): This file contains JavaScript code providing solutions to a variety of string and array challenges.
    *   `reverseStr(str)`: Reverses a given string without using built-in reverse methods.
    *   `longestSubStr(str)`: Finds the length of the longest substring in a given string without repeating characters and returns the substring itself.
    *   `anagramCheck(str1, str2)`: Checks if two strings are anagrams of each other.
    *   `grpAnagram(strArr)`: Groups an array of strings into groups of anagrams.
    *   `checkPalindrome(str)`: Checks if a string is a palindrome, ignoring non-alphanumeric characters and case.
    *   `checkPalindrome1(str)`: Checks if a string is a palindrome, ignoring non-alphanumeric characters and case, using a two-pointer approach.
    *   `compression(str)`: Compresses a string by replacing consecutive repeating characters with the character and the count.
    *   `compression1(str)`: Compresses a string by replacing consecutive repeating characters with the character and the count, using a single pass.
    *   `firstNonRepeatChar(str)`: Finds the first non-repeating character in a string.
    *   `rotateArr(arr, k)`: Rotates an array in-place by k positions using repeated swapping.
    *   `reverseArr(arr, start, end)`: Reverses a portion of an array in-place.
    *   `rotateArr1(arr, k)`: Rotates an array in-place by k positions using the reversal method.
    *   `mergeInterval(interval)`: Merges overlapping intervals in a given array of intervals.
    *   `mergeIntervalAndInsert(interval, newInterval)`: Inserts a new interval into a sorted array of non-overlapping intervals and merges if necessary.
    *   `maxSubArrSum(numArr)`: Finds the maximum sum of a contiguous subarray within a given array using Kadane's Algorithm and returns the subarray that produces it.
    *   `findMissingNum(numArr)`: Finds the missing number in an array of numbers from 1 to n, assuming the array is sorted and contains all numbers from 1 to n except one.
    *   `twoSum(nums, target)`: Finds pairs of numbers in an array that add up to a specific target sum.