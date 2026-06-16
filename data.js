// ARUN DSA — Pattern Sheet Data
// Structure: topics -> subtopics -> problems

const DSA_DATA = [
  {
    id: "array",
    icon: "🔢",
    name: "Array",
    description: "Fundamental collection of elements stored at contiguous memory locations.",
    subtopics: [
      {
        id: "two-pointer",
        name: "Two Pointer",
        description: "Use two indices moving toward or away from each other to reduce redundant comparisons.",
        problems: [
          { name: "Pair with Target Sum (Sorted Array)", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
          { name: "Remove Duplicates from Sorted Array", difficulty: "Easy", link: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/" },
          { name: "Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
          { name: "3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
          { name: "Sort Colors (Dutch Flag)", difficulty: "Medium", link: "https://leetcode.com/problems/sort-colors/" },
          { name: "Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" }
        ]
      },
      {
        id: "sliding-window",
        name: "Sliding Window",
        description: "Maintain a window of fixed or variable size to satisfy a condition efficiently.",
        problems: [
          { name: "Maximum Sum Subarray of Size K", difficulty: "Easy", link: "" },
          { name: "Smallest Subarray with a Given Sum", difficulty: "Medium", link: "" },
          { name: "Longest Substring with K Distinct Characters", difficulty: "Medium", link: "" },
          { name: "Fruits into Baskets", difficulty: "Medium", link: "" },
          { name: "Maximum Sum of Distinct Subarrays with Length K", difficulty: "Medium", link: "" },
          { name: "Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },
          { name: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" },
          { name: "Subarrays with K Different Integers", difficulty: "Hard", link: "https://leetcode.com/problems/subarrays-with-k-different-integers/" }
        ]
      },
      {
        id: "prefix-sum",
        name: "Prefix Sum",
        description: "Precompute cumulative sums so any subarray sum can be answered in O(1).",
        problems: [
          { name: "Range Sum Query - Immutable", difficulty: "Easy", link: "https://leetcode.com/problems/range-sum-query-immutable/" },
          { name: "Find Pivot Index", difficulty: "Easy", link: "https://leetcode.com/problems/find-pivot-index/" },
          { name: "Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
          { name: "Product of Array Except Self", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
          { name: "Continuous Subarray Sum (Multiple of K)", difficulty: "Medium", link: "https://leetcode.com/problems/continuous-subarray-sum/" },
          { name: "Count Subarrays with Equal 0s and 1s", difficulty: "Medium", link: "" }
        ]
      },
      {
        id: "kadane",
        name: "Kadane's Algorithm",
        description: "Track the best subarray sum ending at each index and update the global maximum.",
        problems: [
          { name: "Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
          { name: "Maximum Product Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-product-subarray/" },
          { name: "Maximum Circular Subarray Sum", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-sum-circular-subarray/" },
          { name: "Maximum Sum of Non-Adjacent Elements", difficulty: "Medium", link: "" },
          { name: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" }
        ]
      }
    ]
  },
  {
    id: "strings",
    icon: "🔤",
    name: "Strings",
    description: "Sequence of characters and common string manipulation patterns.",
    subtopics: [
      {
        id: "two-pointer-palindrome",
        name: "Two Pointer (Palindrome)",
        description: "Compare characters from both ends and move inward until the condition fails.",
        problems: [
          { name: "Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
          { name: "Valid Palindrome II", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome-ii/" },
          { name: "Reverse String", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-string/" },
          { name: "Palindromic Substrings", difficulty: "Medium", link: "https://leetcode.com/problems/palindromic-substrings/" },
          { name: "Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/" }
        ]
      },
      {
        id: "sliding-window-string",
        name: "Sliding Window (String)",
        description: "Maintain a moving window and adjust its size to satisfy character constraints.",
        problems: [
          { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
          { name: "Longest Repeating Character Replacement", difficulty: "Medium", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
          { name: "Find All Anagrams in a String", difficulty: "Medium", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/" },
          { name: "Permutation in String", difficulty: "Medium", link: "https://leetcode.com/problems/permutation-in-string/" },
          { name: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" },
          { name: "Longest Substring with At Most Two Distinct Characters", difficulty: "Medium", link: "" }
        ]
      }
    ]
  },
  {
    id: "binary-search",
    icon: "🔍",
    name: "Binary Search",
    description: "Efficient search algorithm that divides the search interval in half.",
    subtopics: [
      {
        id: "classic-binary-search",
        name: "Classic Binary Search",
        description: "Divide-and-conquer to narrow the search space in a sorted array.",
        problems: [
          { name: "Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
          { name: "Search Insert Position", difficulty: "Easy", link: "https://leetcode.com/problems/search-insert-position/" },
          { name: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
          { name: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
          { name: "Find Peak Element", difficulty: "Medium", link: "https://leetcode.com/problems/find-peak-element/" },
          { name: "Single Element in a Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/single-element-in-a-sorted-array/" }
        ]
      },
      {
        id: "lower-upper-bound",
        name: "Lower / Upper Bound",
        description: "Find first/last occurrence or smallest/largest index satisfying a condition.",
        problems: [
          { name: "First and Last Position of Element in Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
          { name: "Count Occurrences of a Number", difficulty: "Easy", link: "" },
          { name: "Floor and Ceil in Sorted Array", difficulty: "Easy", link: "" },
          { name: "Next Greatest Letter", difficulty: "Easy", link: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/" },
          { name: "Number of Negatives in a Sorted Matrix", difficulty: "Easy", link: "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/" }
        ]
      },
      {
        id: "binary-search-on-answer",
        name: "Binary Search on Answers",
        description: "Treat the answer space as sorted and binary search for the min/max feasible value.",
        problems: [
          { name: "Koko Eating Bananas", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" },
          { name: "Capacity to Ship Packages Within D Days", difficulty: "Medium", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" },
          { name: "Split Array Largest Sum", difficulty: "Hard", link: "https://leetcode.com/problems/split-array-largest-sum/" },
          { name: "Minimum Days to Make M Bouquets", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/" },
          { name: "Aggressive Cows (Maximize Minimum Distance)", difficulty: "Hard", link: "" },
          { name: "Allocate Minimum Number of Pages", difficulty: "Hard", link: "" },
          { name: "Median of Two Sorted Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
          { name: "Kth Smallest Element in a Sorted Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/" }
        ]
      },
      {
        id: "search-2d-matrix",
        name: "Search in 2D Matrix",
        description: "Apply binary search row-wise, column-wise, or on the flattened matrix.",
        problems: [
          { name: "Search a 2D Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix/" },
          { name: "Search a 2D Matrix II", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix-ii/" },
          { name: "Count Negative Numbers in a Sorted Matrix", difficulty: "Easy", link: "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/" },
          { name: "Find a Peak Element in a 2D Grid", difficulty: "Hard", link: "" }
        ]
      }
    ]
  },
  {
    id: "stack",
    icon: "📚",
    name: "Stack",
    description: "LIFO (Last In First Out) data structure patterns.",
    subtopics: [
      {
        id: "monotonic-stack",
        name: "Monotonic Stack",
        description: "Maintain an increasing/decreasing stack for next/prev greater or smaller elements.",
        problems: [
          { name: "Next Greater Element I", difficulty: "Easy", link: "https://leetcode.com/problems/next-greater-element-i/" },
          { name: "Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" },
          { name: "Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
          { name: "Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" },
          { name: "Maximal Rectangle", difficulty: "Hard", link: "https://leetcode.com/problems/maximal-rectangle/" },
          { name: "Asteroid Collision", difficulty: "Medium", link: "https://leetcode.com/problems/asteroid-collision/" },
          { name: "Sum of Subarray Minimums", difficulty: "Medium", link: "https://leetcode.com/problems/sum-of-subarray-minimums/" }
        ]
      },
      {
        id: "expression-evaluation",
        name: "Expression Evaluation",
        description: "Use stacks or postfix evaluation to handle numbers and operators.",
        problems: [
          { name: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
          { name: "Evaluate Reverse Polish Notation", difficulty: "Medium", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
          { name: "Basic Calculator", difficulty: "Hard", link: "https://leetcode.com/problems/basic-calculator/" },
          { name: "Basic Calculator II", difficulty: "Medium", link: "https://leetcode.com/problems/basic-calculator-ii/" }
        ]
      },
      {
        id: "stack-simulation",
        name: "Stack Simulation / Undo",
        description: "Simulate operations with a stack: pop on undo, remove duplicates, collapse characters.",
        problems: [
          { name: "Remove All Adjacent Duplicates in String", difficulty: "Easy", link: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/" },
          { name: "Backspace String Compare", difficulty: "Easy", link: "https://leetcode.com/problems/backspace-string-compare/" },
          { name: "Simplify Path", difficulty: "Medium", link: "https://leetcode.com/problems/simplify-path/" },
          { name: "Remove K Digits", difficulty: "Medium", link: "https://leetcode.com/problems/remove-k-digits/" }
        ]
      },
      {
        id: "parenthesis-scoring",
        name: "Parenthesis & Scoring",
        description: "Push opening symbols, validate closing ones, and track count or score.",
        problems: [
          { name: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
          { name: "Score of Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/score-of-parentheses/" },
          { name: "Minimum Add to Make Parentheses Valid", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/" },
          { name: "Minimum Remove to Make Valid Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/" }
        ]
      },
      {
        id: "stack-based-design",
        name: "Stack-Based Design",
        description: "Use two stacks to implement another structure or maintain extra info.",
        problems: [
          { name: "Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
          { name: "Implement Queue using Stacks", difficulty: "Easy", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
          { name: "Implement Stack using Queues", difficulty: "Easy", link: "https://leetcode.com/problems/implement-stack-using-queues/" },
          { name: "Maximum Frequency Stack", difficulty: "Hard", link: "https://leetcode.com/problems/maximum-frequency-stack/" },
          { name: "Design a Stack With Increment Operation", difficulty: "Medium", link: "https://leetcode.com/problems/design-a-stack-with-increment-operation/" }
        ]
      },
      {
        id: "stack-greedy",
        name: "Stack + Greedy",
        description: "Combine stack properties with greedy choices to optimize strings or numbers.",
        problems: [
          { name: "Remove Duplicate Letters", difficulty: "Medium", link: "https://leetcode.com/problems/remove-duplicate-letters/" },
          { name: "Smallest Subsequence of Distinct Characters", difficulty: "Medium", link: "https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/" },
          { name: "Remove K Digits", difficulty: "Medium", link: "https://leetcode.com/problems/remove-k-digits/" },
          { name: "132 Pattern", difficulty: "Medium", link: "https://leetcode.com/problems/132-pattern/" },
          { name: "Create Maximum Number", difficulty: "Hard", link: "" }
        ]
      },
      {
        id: "recursive-stack",
        name: "Recursive Stack",
        description: "Handle the top/head element recursively, recurse on the rest, then combine results.",
        problems: [
          { name: "Reverse a Stack using Recursion", difficulty: "Medium", link: "" },
          { name: "Sort a Stack using Recursion", difficulty: "Medium", link: "" },
          { name: "Insert at Bottom of a Stack", difficulty: "Medium", link: "" }
        ]
      }
    ]
  },
  {
    id: "recursion",
    icon: "🔄",
    name: "Recursion",
    description: "Solving problems by breaking them down into smaller, self-similar subproblems.",
    subtopics: [
      {
        id: "linear-recursion",
        name: "Linear Recursion",
        description: "Solve problems by reducing them to a simpler instance of the same problem.",
        problems: [
          { name: "Factorial of a Number", difficulty: "Easy", link: "" },
          { name: "Sum of Digits", difficulty: "Easy", link: "" },
          { name: "Power of a Number (Fast Power)", difficulty: "Medium", link: "https://leetcode.com/problems/powx-n/" },
          { name: "Reverse a String using Recursion", difficulty: "Easy", link: "" }
        ]
      },
      {
        id: "non-linear-recursion",
        name: "Non-Linear Recursion",
        description: "Make multiple recursive calls at each step and combine the results.",
        problems: [
          { name: "Fibonacci Number", difficulty: "Easy", link: "https://leetcode.com/problems/fibonacci-number/" },
          { name: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
          { name: "Tower of Hanoi", difficulty: "Medium", link: "" },
          { name: "Generate Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/generate-parentheses/" }
        ]
      },
      {
        id: "divide-and-conquer",
        name: "Divide & Conquer",
        description: "Divide the problem into smaller subproblems, solve recursively, and combine results.",
        problems: [
          { name: "Merge Sort", difficulty: "Medium", link: "" },
          { name: "Quick Sort", difficulty: "Medium", link: "" },
          { name: "Maximum Subarray (D&C Approach)", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray/" },
          { name: "Count of Smaller Numbers After Self", difficulty: "Hard", link: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/" },
          { name: "Pow(x, n)", difficulty: "Medium", link: "https://leetcode.com/problems/powx-n/" }
        ]
      },
      {
        id: "recursion-linked-list",
        name: "Recursion on LinkedList/Stack",
        description: "Process structures recursively by handling the first/last element and recursing on the rest.",
        problems: [
          { name: "Reverse Linked List (Recursive)", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
          { name: "Reverse Nodes in k-Group", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
          { name: "Merge Two Sorted Lists (Recursive)", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { name: "Flatten a Multilevel Doubly Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" }
        ]
      },
      {
        id: "subsequences",
        name: "Subsequences",
        description: "Explore all subsets by choosing to include or exclude each element.",
        problems: [
          { name: "Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
          { name: "Subsets II", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/" },
          { name: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" }
        ]
      }
    ]
  },
  {
    id: "linked-list",
    icon: "🔗",
    name: "Linked List",
    description: "Linear data structure where elements are not stored contiguously.",
    subtopics: [
      {
        id: "basic-operations",
        name: "Basic Operations",
        description: "Directly manipulate pointers to insert, delete, traverse, and get length.",
        problems: [
          { name: "Design Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/design-linked-list/" },
          { name: "Delete Node in a Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-linked-list/" },
          { name: "Remove Nth Node From End of List", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
          { name: "Add Two Numbers", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers/" },
          { name: "Intersection of Two Linked Lists", difficulty: "Easy", link: "https://leetcode.com/problems/intersection-of-two-linked-lists/" },
          { name: "Copy List with Random Pointer", difficulty: "Medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
        ]
      },
      {
        id: "fast-slow-pointers",
        name: "Fast and Slow Pointers",
        description: "Use two pointers at different speeds to detect cycles, middle node, or duplicates.",
        problems: [
          { name: "Middle of the Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
          { name: "Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
          { name: "Linked List Cycle II", difficulty: "Medium", link: "https://leetcode.com/problems/linked-list-cycle-ii/" },
          { name: "Happy Number", difficulty: "Easy", link: "https://leetcode.com/problems/happy-number/" },
          { name: "Palindrome Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/palindrome-linked-list/" }
        ]
      },
      {
        id: "reversal-pattern",
        name: "Reversal Pattern",
        description: "Reverse entire, partial, or grouped lists to reorder nodes.",
        problems: [
          { name: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
          { name: "Reverse Linked List II", difficulty: "Medium", link: "https://leetcode.com/problems/reverse-linked-list-ii/" },
          { name: "Reverse Nodes in k-Group", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
          { name: "Swap Nodes in Pairs", difficulty: "Medium", link: "https://leetcode.com/problems/swap-nodes-in-pairs/" },
          { name: "Rotate List", difficulty: "Medium", link: "https://leetcode.com/problems/rotate-list/" },
          { name: "Odd Even Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/odd-even-linked-list/" }
        ]
      },
      {
        id: "merge-sort-ll",
        name: "Merge / Sort",
        description: "Merge sorted lists, sort with merge sort, or reorder via middle + reverse + merge.",
        problems: [
          { name: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
          { name: "Merge k Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
          { name: "Sort List", difficulty: "Medium", link: "https://leetcode.com/problems/sort-list/" },
          { name: "Reorder List", difficulty: "Medium", link: "https://leetcode.com/problems/reorder-list/" },
          { name: "Partition List", difficulty: "Medium", link: "https://leetcode.com/problems/partition-list/" },
          { name: "Insertion Sort List", difficulty: "Medium", link: "https://leetcode.com/problems/insertion-sort-list/" },
          { name: "Sort a Linked List of 0s, 1s and 2s", difficulty: "Medium", link: "" }
        ]
      },
      {
        id: "ll-with-stack-hashmap",
        name: "LinkedList with Stack/HashMap",
        description: "Use a stack for backward traversal, carry logic, or finding the next greater node.",
        problems: [
          { name: "Next Greater Node In Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/next-greater-node-in-linked-list/" },
          { name: "Add Two Numbers II", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers-ii/" },
          { name: "Remove Zero Sum Consecutive Nodes", difficulty: "Medium", link: "https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/" },
          { name: "LRU Cache", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/" },
          { name: "Flatten a Multilevel Doubly Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" }
        ]
      }
    ]
  },
  {
    id: "double-linked-list",
    icon: "⛓️",
    name: "Double Linked List",
    description: "Linked list with navigation in both forward and backward directions.",
    subtopics: [
      {
        id: "basic-dll-operations",
        name: "Basic DLL Operations",
        description: "Maintain prev and next pointers for insert, delete, traversal, and O(1) cache operations.",
        problems: [
          { name: "Design Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/design-linked-list/" },
          { name: "LRU Cache", difficulty: "Medium", link: "https://leetcode.com/problems/lru-cache/" },
          { name: "LFU Cache", difficulty: "Hard", link: "https://leetcode.com/problems/lfu-cache/" },
          { name: "Design Browser History", difficulty: "Medium", link: "https://leetcode.com/problems/design-browser-history/" },
          { name: "All O`one Data Structure", difficulty: "Hard", link: "https://leetcode.com/problems/all-oone-data-structure/" },
          { name: "Design a Doubly Linked List with Get Random", difficulty: "Medium", link: "" }
        ]
      },
      {
        id: "dll-merge-sort-reorder",
        name: "Merge / Sort / Reorder",
        description: "Use prev/next pointers to merge, sort, reorder, flatten, or perform pointer-based checks.",
        problems: [
          { name: "Flatten a Multilevel Doubly Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" },
          { name: "Convert Sorted Array to BST then to DLL", difficulty: "Medium", link: "" },
          { name: "Convert Binary Tree to DLL (Boundary Traversal)", difficulty: "Medium", link: "" }
        ]
      }
    ]
  },
  {
    id: "hashmap",
    icon: "#️⃣",
    name: "HashMap",
    description: "Key-value pair data structure for O(1) average time complexity lookups.",
    subtopics: [
      {
        id: "frequency-map",
        name: "Frequency Map / Counting",
        description: "Count elements to find majority, top-k frequent, or sort by frequency.",
        problems: [
          { name: "Majority Element", difficulty: "Easy", link: "https://leetcode.com/problems/majority-element/" },
          { name: "Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
          { name: "Sort Characters by Frequency", difficulty: "Medium", link: "https://leetcode.com/problems/sort-characters-by-frequency/" },
          { name: "Group Anagrams", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" }
        ]
      },
      {
        id: "prefix-sum-with-map",
        name: "Prefix-Sum with Map",
        description: "Track cumulative sums; map stores first occurrence to solve subarray sum problems.",
        problems: [
          { name: "Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
          { name: "Contiguous Array (Equal 0s and 1s)", difficulty: "Medium", link: "https://leetcode.com/problems/contiguous-array/" },
          { name: "Continuous Subarray Sum", difficulty: "Medium", link: "https://leetcode.com/problems/continuous-subarray-sum/" },
          { name: "Maximum Size Subarray Sum Equals K", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/" }
        ]
      },
      {
        id: "sliding-window-hashmap",
        name: "Sliding Window + HashMap",
        description: "Maintain counts in a moving window, expand/shrink, and track longest/shortest satisfying condition.",
        problems: [
          { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
          { name: "Longest Substring with At Most K Distinct Characters", difficulty: "Medium", link: "" },
          { name: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" },
          { name: "Subarrays with K Different Integers", difficulty: "Hard", link: "https://leetcode.com/problems/subarrays-with-k-different-integers/" },
          { name: "Find All Anagrams in a String", difficulty: "Medium", link: "https://leetcode.com/problems/find-all-anagrams-in-a-string/" }
        ]
      }
    ]
  },
  {
    id: "tree",
    icon: "🌳",
    name: "Tree",
    description: "Hierarchical data structure with a root value and subtrees of children.",
    subtopics: [
      {
        id: "dfs-traversals",
        name: "DFS Traversals",
        description: "Standard DFS used for max depth, path sums, and subtree calculations.",
        problems: [
          { name: "Binary Tree Inorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
          { name: "Binary Tree Preorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-preorder-traversal/" },
          { name: "Binary Tree Postorder Traversal", difficulty: "Easy", link: "https://leetcode.com/problems/binary-tree-postorder-traversal/" },
          { name: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
          { name: "Diameter of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
          { name: "Balanced Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/" },
          { name: "Path Sum", difficulty: "Easy", link: "https://leetcode.com/problems/path-sum/" },
          { name: "Path Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/path-sum-ii/" },
          { name: "Binary Tree Maximum Path Sum", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
          { name: "Same Tree", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/" },
          { name: "Symmetric Tree", difficulty: "Easy", link: "https://leetcode.com/problems/symmetric-tree/" },
          { name: "Invert Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree/" },
          { name: "Sum Root to Leaf Numbers", difficulty: "Medium", link: "https://leetcode.com/problems/sum-root-to-leaf-numbers/" },
          { name: "Count Good Nodes in Binary Tree", difficulty: "Medium", link: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/" },
          { name: "Flatten Binary Tree to Linked List", difficulty: "Medium", link: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" }
        ]
      },
      {
        id: "bfs-level-order",
        name: "BFS / Level-Order",
        description: "Use a queue to traverse level by level, calculating sums, averages, or side views.",
        problems: [
          { name: "Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
          { name: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" },
          { name: "Binary Tree Right Side View", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-right-side-view/" },
          { name: "Average of Levels in Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/average-of-levels-in-binary-tree/" },
          { name: "Minimum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/minimum-depth-of-binary-tree/" },
          { name: "Populating Next Right Pointers in Each Node", difficulty: "Medium", link: "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/" },
          { name: "Cousins in Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/cousins-in-binary-tree/" }
        ]
      },
      {
        id: "lowest-common-ancestor",
        name: "Lowest Common Ancestor",
        description: "Use DFS recursion or parent-pointer mapping to find the common ancestor efficiently.",
        problems: [
          { name: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
          { name: "Lowest Common Ancestor of a BST", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
          { name: "Lowest Common Ancestor of Deepest Leaves", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/" },
          { name: "Kth Ancestor of a Tree Node", difficulty: "Hard", link: "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/" }
        ]
      },
      {
        id: "tree-serialization",
        name: "Serialization / Construction",
        description: "Preorder/level-order encode-decode to reconstruct or flatten a tree.",
        problems: [
          { name: "Serialize and Deserialize Binary Tree", difficulty: "Hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
          { name: "Construct Binary Tree from Preorder and Inorder", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
          { name: "Construct Binary Tree from Inorder and Postorder", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/" },
          { name: "Construct Binary Tree from String", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-string/" },
          { name: "Find Duplicate Subtrees", difficulty: "Medium", link: "https://leetcode.com/problems/find-duplicate-subtrees/" }
        ]
      }
    ]
  },
  {
    id: "binary-search-tree",
    icon: "🌲",
    name: "Binary Search Tree",
    description: "Tree data structure where left child < root < right child.",
    subtopics: [
      {
        id: "bst-operations",
        name: "BST Operations",
        description: "Leverage the BST property for search, insertion, deletion, and range queries.",
        problems: [
          { name: "Search in a Binary Search Tree", difficulty: "Easy", link: "https://leetcode.com/problems/search-in-a-binary-search-tree/" },
          { name: "Insert into a Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/insert-into-a-binary-search-tree/" },
          { name: "Delete Node in a BST", difficulty: "Medium", link: "https://leetcode.com/problems/delete-node-in-a-bst/" },
          { name: "Validate Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
          { name: "Kth Smallest Element in a BST", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
          { name: "Convert Sorted Array to Binary Search Tree", difficulty: "Easy", link: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/" },
          { name: "Two Sum IV - Input is a BST", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/" },
          { name: "Recover Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/recover-binary-search-tree/" },
          { name: "Binary Search Tree Iterator", difficulty: "Medium", link: "https://leetcode.com/problems/binary-search-tree-iterator/" }
        ]
      },
      {
        id: "bst-lca-range",
        name: "LCA & Range Queries",
        description: "Use the BST property to traverse from root and find the split point.",
        problems: [
          { name: "Lowest Common Ancestor of a BST", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
          { name: "Range Sum of BST", difficulty: "Easy", link: "https://leetcode.com/problems/range-sum-of-bst/" },
          { name: "Trim a Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/trim-a-binary-search-tree/" }
        ]
      }
    ]
  },
  {
    id: "graph",
    icon: "🕸️",
    name: "Graph",
    description: "Non-linear data structure consisting of nodes and edges.",
    subtopics: [
      {
        id: "bfs-unweighted",
        name: "BFS (Unweighted Path)",
        description: "Standard BFS to track distance/levels with queue-based traversal, multi-source if needed.",
        problems: [
          { name: "Rotting Oranges", difficulty: "Medium", link: "https://leetcode.com/problems/rotting-oranges/" },
          { name: "01 Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/01-matrix/" },
          { name: "Word Ladder", difficulty: "Hard", link: "https://leetcode.com/problems/word-ladder/" },
          { name: "Shortest Path in Binary Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
          { name: "Snakes and Ladders", difficulty: "Medium", link: "https://leetcode.com/problems/snakes-and-ladders/" },
          { name: "Open the Lock", difficulty: "Medium", link: "https://leetcode.com/problems/open-the-lock/" }
        ]
      },
      {
        id: "dfs-connectivity",
        name: "DFS (Connectivity)",
        description: "DFS recursion or stack to track visited nodes, find components, or detect cycles.",
        problems: [
          { name: "Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/" },
          { name: "Number of Connected Components in an Undirected Graph", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/" },
          { name: "Flood Fill", difficulty: "Easy", link: "https://leetcode.com/problems/flood-fill/" },
          { name: "Surrounded Regions", difficulty: "Medium", link: "https://leetcode.com/problems/surrounded-regions/" },
          { name: "Pacific Atlantic Water Flow", difficulty: "Medium", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
          { name: "Graph Valid Tree", difficulty: "Medium", link: "https://leetcode.com/problems/graph-valid-tree/" },
          { name: "Course Schedule (Cycle Detection)", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
          { name: "Max Area of Island", difficulty: "Medium", link: "https://leetcode.com/problems/max-area-of-island/" },
          { name: "Detect Cycle in a Directed Graph", difficulty: "Medium", link: "" },
          { name: "Detect Cycle in an Undirected Graph", difficulty: "Medium", link: "" },
          { name: "Number of Provinces", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-provinces/" },
          { name: "Is Graph Bipartite?", difficulty: "Medium", link: "https://leetcode.com/problems/is-graph-bipartite/" }
        ]
      },
      {
        id: "topological-sort",
        name: "Topological Sort",
        description: "DFS postorder or BFS (Kahn's algorithm) to order nodes respecting dependencies.",
        problems: [
          { name: "Course Schedule", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
          { name: "Course Schedule II", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule-ii/" },
          { name: "Alien Dictionary", difficulty: "Hard", link: "https://leetcode.com/problems/alien-dictionary/" },
          { name: "Sequence Reconstruction", difficulty: "Medium", link: "https://leetcode.com/problems/sequence-reconstruction/" },
          { name: "Minimum Height Trees", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-height-trees/" },
          { name: "Find All Possible Recipes from Given Supplies", difficulty: "Medium", link: "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/" },
          { name: "Parallel Courses", difficulty: "Medium", link: "" }
        ]
      },
      {
        id: "mst-union-find",
        name: "MST / Union-Find",
        description: "Use Kruskal's, Prim's, or Union-Find to find MSTs, minimum cost connections, or detect cycles.",
        problems: [
          { name: "Number of Provinces", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-provinces/" },
          { name: "Redundant Connection", difficulty: "Medium", link: "https://leetcode.com/problems/redundant-connection/" },
          { name: "Min Cost to Connect All Points", difficulty: "Medium", link: "https://leetcode.com/problems/min-cost-to-connect-all-points/" },
          { name: "Number of Operations to Make Network Connected", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/" },
          { name: "Accounts Merge", difficulty: "Medium", link: "https://leetcode.com/problems/accounts-merge/" },
          { name: "Swim in Rising Water", difficulty: "Hard", link: "https://leetcode.com/problems/swim-in-rising-water/" },
          { name: "Optimize Water Distribution in a Village", difficulty: "Hard", link: "" }
        ]
      },
      {
        id: "dijkstra",
        name: "Dijkstra (Weighted)",
        description: "Use a priority queue, relax edges, and track shortest distances.",
        problems: [
          { name: "Network Delay Time", difficulty: "Medium", link: "https://leetcode.com/problems/network-delay-time/" },
          { name: "Cheapest Flights Within K Stops", difficulty: "Medium", link: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" },
          { name: "Path with Maximum Probability", difficulty: "Medium", link: "https://leetcode.com/problems/path-with-maximum-probability/" },
          { name: "Path With Minimum Effort", difficulty: "Medium", link: "https://leetcode.com/problems/path-with-minimum-effort/" },
          { name: "Swim in Rising Water", difficulty: "Hard", link: "https://leetcode.com/problems/swim-in-rising-water/" },
          { name: "Shortest Path in a Grid with Obstacle Elimination", difficulty: "Hard", link: "https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/" },
          { name: "Minimum Cost to Make at Least One Valid Path", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/" }
        ]
      },
      {
        id: "bellman-ford",
        name: "Bellman-Ford",
        description: "Relax all edges V-1 times to detect negative cycles.",
        problems: [
          { name: "Cheapest Flights Within K Stops (Bellman-Ford)", difficulty: "Medium", link: "https://leetcode.com/problems/cheapest-flights-within-k-stops/" },
          { name: "Negative Weight Cycle Detection", difficulty: "Medium", link: "" },
          { name: "Find the City With the Smallest Number of Neighbors", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/" }
        ]
      },
      {
        id: "floyd-warshall",
        name: "Floyd-Warshall",
        description: "DP over the adjacency matrix to find shortest paths between all pairs of nodes.",
        problems: [
          { name: "Find the City With the Smallest Number of Neighbors", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/" },
          { name: "Evaluate Division (Graph + Floyd-Warshall)", difficulty: "Medium", link: "https://leetcode.com/problems/evaluate-division/" },
          { name: "Course Schedule IV", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule-iv/" }
        ]
      }
    ]
  },
  {
    id: "heap",
    icon: "⛰️",
    name: "Heap",
    description: "Priority queue data structure for efficient retrieval of highest/lowest priority elements.",
    subtopics: [
      {
        id: "top-k-elements",
        name: "Top-K Elements",
        description: "Use a min-heap for top-k largest or a max-heap for top-k smallest, maintaining a heap of size k.",
        problems: [
          { name: "Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
          { name: "Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
          { name: "K Closest Points to Origin", difficulty: "Medium", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },
          { name: "Kth Largest Element in a Stream", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
          { name: "Find K Pairs with Smallest Sums", difficulty: "Medium", link: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/" },
          { name: "Reorganize String", difficulty: "Medium", link: "https://leetcode.com/problems/reorganize-string/" }
        ]
      },
      {
        id: "merge-k-sorted",
        name: "Merge K Sorted",
        description: "Use a min-heap to merge multiple sorted arrays or lists efficiently.",
        problems: [
          { name: "Merge k Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
          { name: "Smallest Range Covering Elements from K Lists", difficulty: "Hard", link: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/" },
          { name: "Find K Pairs with Smallest Sums", difficulty: "Medium", link: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/" }
        ]
      },
      {
        id: "heap-sliding-window",
        name: "Heap with Sliding Window",
        description: "Maintain a heap of elements in the window, popping outdated elements to track the maximum.",
        problems: [
          { name: "Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },
          { name: "Sliding Window Median", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-median/" },
          { name: "Maximum Performance of a Team", difficulty: "Hard", link: "https://leetcode.com/problems/maximum-performance-of-a-team/" }
        ]
      },
      {
        id: "heap-implementation",
        name: "Implementation of Heap",
        description: "Design and implement a heap from scratch.",
        problems: [
          { name: "Implement a Min-Heap from Scratch", difficulty: "Medium", link: "" },
          { name: "Design Twitter (Heap-based feed)", difficulty: "Medium", link: "https://leetcode.com/problems/design-twitter/" },
          { name: "IPO (Max Heap of Capital/Profit)", difficulty: "Hard", link: "https://leetcode.com/problems/ipo/" }
        ]
      },
      {
        id: "huffman-pattern",
        name: "Huffman Pattern",
        description: "Repeatedly combine the two smallest elements to minimize total cost.",
        problems: [
          { name: "Minimum Cost to Connect Sticks", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/" },
          { name: "Last Stone Weight", difficulty: "Easy", link: "https://leetcode.com/problems/last-stone-weight/" },
          { name: "Huffman Encoding", difficulty: "Medium", link: "" },
          { name: "Minimum Time to Build Blocks", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-time-to-build-blocks/" },
          { name: "Connect Ropes with Minimum Cost", difficulty: "Easy", link: "" }
        ]
      }
    ]
  },
  {
    id: "backtracking",
    icon: "🧩",
    name: "Backtracking",
    description: "Recursively build a solution incrementally, undoing choices that fail.",
    subtopics: [
      {
        id: "choice-based-backtracking",
        name: "Choice-Based Backtracking",
        description: "Used to generate all possible combinations, subsets, or permutations.",
        problems: [
          { name: "Permutations", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
          { name: "Permutations II", difficulty: "Medium", link: "https://leetcode.com/problems/permutations-ii/" },
          { name: "Combinations", difficulty: "Medium", link: "https://leetcode.com/problems/combinations/" },
          { name: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
          { name: "Combination Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-ii/" },
          { name: "Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
          { name: "Subsets II", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/" },
          { name: "Letter Combinations of a Phone Number", difficulty: "Medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
          { name: "Palindrome Partitioning", difficulty: "Medium", link: "https://leetcode.com/problems/palindrome-partitioning/" }
        ]
      },
      {
        id: "constraint-based-backtracking",
        name: "Constraint-Based Backtracking",
        description: "At each step, choose whether to include an element and explore all subsets/choices recursively.",
        problems: [
          { name: "N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" },
          { name: "Sudoku Solver", difficulty: "Hard", link: "https://leetcode.com/problems/sudoku-solver/" },
          { name: "Word Search", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" },
          { name: "Word Search II", difficulty: "Hard", link: "https://leetcode.com/problems/word-search-ii/" },
          { name: "Restore IP Addresses", difficulty: "Medium", link: "https://leetcode.com/problems/restore-ip-addresses/" },
          { name: "Matchsticks to Square", difficulty: "Medium", link: "https://leetcode.com/problems/matchsticks-to-square/" }
        ]
      },
      {
        id: "grid-path-backtracking",
        name: "Grid / Path Backtracking",
        description: "Move recursively through a grid, exploring all valid paths and backtracking after each move.",
        problems: [
          { name: "Word Search", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" },
          { name: "Unique Paths III", difficulty: "Hard", link: "https://leetcode.com/problems/unique-paths-iii/" },
          { name: "Path with Maximum Gold", difficulty: "Medium", link: "https://leetcode.com/problems/path-with-maximum-gold/" },
          { name: "Number of Islands II (Backtracking variant)", difficulty: "Hard", link: "" },
          { name: "Rat in a Maze", difficulty: "Medium", link: "" }
        ]
      },
      {
        id: "decision-tree-sequence",
        name: "Decision Tree / Sequence Generation",
        description: "Generate sequences or strings recursively by making a choice at each step.",
        problems: [
          { name: "Generate Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/generate-parentheses/" },
          { name: "Beautiful Arrangement", difficulty: "Medium", link: "https://leetcode.com/problems/beautiful-arrangement/" },
          { name: "Gray Code", difficulty: "Medium", link: "https://leetcode.com/problems/gray-code/" },
          { name: "Different Ways to Add Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/different-ways-to-add-parentheses/" }
        ]
      }
    ]
  },
  {
    id: "greedy",
    icon: "💰",
    name: "Greedy",
    description: "Make the locally optimal choice at each step to achieve a global optimum.",
    subtopics: [
      {
        id: "intervals-reach",
        name: "Intervals & Reach",
        description: "Sort intervals or extend reach as far as possible to maximize tasks done or minimize steps.",
        problems: [
          { name: "Merge Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/merge-intervals/" },
          { name: "Insert Interval", difficulty: "Medium", link: "https://leetcode.com/problems/insert-interval/" },
          { name: "Non-overlapping Intervals", difficulty: "Medium", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
          { name: "Jump Game", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game/" },
          { name: "Jump Game II", difficulty: "Medium", link: "https://leetcode.com/problems/jump-game-ii/" },
          { name: "Minimum Number of Arrows to Burst Balloons", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" },
          { name: "Meeting Rooms II", difficulty: "Medium", link: "https://leetcode.com/problems/meeting-rooms-ii/" },
          { name: "Video Stitching", difficulty: "Medium", link: "https://leetcode.com/problems/video-stitching/" },
          { name: "Car Pooling", difficulty: "Medium", link: "https://leetcode.com/problems/car-pooling/" },
          { name: "Partition Labels", difficulty: "Medium", link: "https://leetcode.com/problems/partition-labels/" }
        ]
      },
      {
        id: "sorting-local-choice",
        name: "Sorting / Local Choice",
        description: "Sort the array or select elements, making a locally optimal choice for the global optimum.",
        problems: [
          { name: "Assign Cookies", difficulty: "Easy", link: "https://leetcode.com/problems/assign-cookies/" },
          { name: "Lemonade Change", difficulty: "Easy", link: "https://leetcode.com/problems/lemonade-change/" },
          { name: "Gas Station", difficulty: "Medium", link: "https://leetcode.com/problems/gas-station/" },
          { name: "Candy", difficulty: "Hard", link: "https://leetcode.com/problems/candy/" },
          { name: "Boats to Save People", difficulty: "Medium", link: "https://leetcode.com/problems/boats-to-save-people/" },
          { name: "Task Scheduler", difficulty: "Medium", link: "https://leetcode.com/problems/task-scheduler/" },
          { name: "Maximum Units on a Truck", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-units-on-a-truck/" },
          { name: "Minimum Platforms", difficulty: "Medium", link: "" },
          { name: "Greedy Job Sequencing", difficulty: "Medium", link: "" }
        ]
      }
    ]
  },
  {
    id: "dynamic-programming",
    icon: "🧮",
    name: "Dynamic Programming",
    description: "Break problems into simpler subproblems and store their solutions.",
    subtopics: [
      {
        id: "1d-linear-dp",
        name: "1D / Linear DP",
        description: "Track the optimal solution using a 1D array for sequences, sums, or counts.",
        problems: [
          { name: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
          { name: "House Robber", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber/" },
          { name: "House Robber II", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber-ii/" },
          { name: "Min Cost Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/min-cost-climbing-stairs/" },
          { name: "Decode Ways", difficulty: "Medium", link: "https://leetcode.com/problems/decode-ways/" }
        ]
      },
      {
        id: "2d-grid-dp",
        name: "2D / Grid DP",
        description: "Use a 2D array to track states for row/column movement or path constraints.",
        problems: [
          { name: "Unique Paths", difficulty: "Medium", link: "https://leetcode.com/problems/unique-paths/" },
          { name: "Unique Paths II", difficulty: "Medium", link: "https://leetcode.com/problems/unique-paths-ii/" },
          { name: "Minimum Path Sum", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-path-sum/" },
          { name: "Triangle", difficulty: "Medium", link: "https://leetcode.com/problems/triangle/" },
          { name: "Dungeon Game", difficulty: "Hard", link: "https://leetcode.com/problems/dungeon-game/" },
          { name: "Cherry Pickup", difficulty: "Hard", link: "https://leetcode.com/problems/cherry-pickup/" },
          { name: "Maximal Square", difficulty: "Medium", link: "https://leetcode.com/problems/maximal-square/" },
          { name: "Minimum Falling Path Sum", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-falling-path-sum/" }
        ]
      },
      {
        id: "dp-on-strings",
        name: "DP on Strings",
        description: "Use 2D DP where index i,j represent substrings/subsequences to solve LCS, palindrome, or edit distance.",
        problems: [
          { name: "Longest Common Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-common-subsequence/" },
          { name: "Edit Distance", difficulty: "Medium", link: "https://leetcode.com/problems/edit-distance/" },
          { name: "Longest Palindromic Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-subsequence/" },
          { name: "Distinct Subsequences", difficulty: "Hard", link: "https://leetcode.com/problems/distinct-subsequences/" },
          { name: "Wildcard Matching", difficulty: "Hard", link: "https://leetcode.com/problems/wildcard-matching/" },
          { name: "Regular Expression Matching", difficulty: "Hard", link: "https://leetcode.com/problems/regular-expression-matching/" },
          { name: "Shortest Common Supersequence", difficulty: "Hard", link: "https://leetcode.com/problems/shortest-common-supersequence/" },
          { name: "Longest Common Substring", difficulty: "Medium", link: "" },
          { name: "Minimum Insertions to Make Palindrome", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/" },
          { name: "Interleaving String", difficulty: "Medium", link: "https://leetcode.com/problems/interleaving-string/" }
        ]
      },
      {
        id: "dp-on-intervals",
        name: "DP on Intervals",
        description: "Track optimal solutions for subarrays/intervals: matrix chain, merging, or balloon-burst patterns.",
        problems: [
          { name: "Matrix Chain Multiplication", difficulty: "Hard", link: "" },
          { name: "Burst Balloons", difficulty: "Hard", link: "https://leetcode.com/problems/burst-balloons/" },
          { name: "Minimum Cost to Merge Stones", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-cost-to-merge-stones/" },
          { name: "Palindrome Partitioning II", difficulty: "Hard", link: "https://leetcode.com/problems/palindrome-partitioning-ii/" },
          { name: "Strange Printer", difficulty: "Hard", link: "https://leetcode.com/problems/strange-printer/" },
          { name: "Minimum Score Triangulation of Polygon", difficulty: "Medium", link: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/" }
        ]
      },
      {
        id: "dp-trees-dags",
        name: "DP on Trees / DAGs",
        description: "Use recursion with memoization to track states along tree paths via post-order traversal.",
        problems: [
          { name: "House Robber III", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber-iii/" },
          { name: "Binary Tree Cameras", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-cameras/" },
          { name: "Longest Path With Different Adjacent Characters", difficulty: "Hard", link: "https://leetcode.com/problems/longest-path-with-different-adjacent-characters/" },
          { name: "Diameter of N-Ary Tree", difficulty: "Medium", link: "" },
          { name: "Maximum Path Sum in a DAG", difficulty: "Hard", link: "" },
          { name: "Longest Increasing Path in a Matrix", difficulty: "Hard", link: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/" }
        ]
      },
      {
        id: "knapsack-subset-sum",
        name: "Knapsack / Subset Sum",
        description: "Track states based on weight/value for classic 0-1, bounded, or unbounded variants.",
        problems: [
          { name: "Partition Equal Subset Sum", difficulty: "Medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
          { name: "Target Sum", difficulty: "Medium", link: "https://leetcode.com/problems/target-sum/" },
          { name: "Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" },
          { name: "Coin Change II", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change-ii/" },
          { name: "0/1 Knapsack", difficulty: "Medium", link: "" },
          { name: "Unbounded Knapsack", difficulty: "Medium", link: "" },
          { name: "Combination Sum IV", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-iv/" },
          { name: "Last Stone Weight II", difficulty: "Medium", link: "https://leetcode.com/problems/last-stone-weight-ii/" }
        ]
      },
      {
        id: "dp-on-stocks",
        name: "DP on Stocks",
        description: "State machine DP to track whether you are holding a stock or not.",
        problems: [
          { name: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
          { name: "Best Time to Buy and Sell Stock II", difficulty: "Medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/" },
          { name: "Best Time to Buy and Sell Stock III", difficulty: "Hard", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/" },
          { name: "Best Time to Buy and Sell Stock IV", difficulty: "Hard", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/" },
          { name: "Best Time to Buy and Sell Stock with Cooldown", difficulty: "Medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/" },
          { name: "Best Time to Buy and Sell Stock with Transaction Fee", difficulty: "Medium", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/" }
        ]
      }
    ]
  },
  {
    id: "trie",
    icon: "📖",
    name: "Trie",
    description: "Tree-based structure for efficiently storing and retrieving keys in a dataset of strings.",
    subtopics: [
      {
        id: "basic-trie-operations",
        name: "Basic Trie Operations",
        description: "Build a trie, insert words, and search full words or prefixes efficiently.",
        problems: [
          { name: "Implement Trie (Prefix Tree)", difficulty: "Medium", link: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
          { name: "Design Add and Search Words Data Structure", difficulty: "Medium", link: "https://leetcode.com/problems/design-add-and-search-words-data-structure/" },
          { name: "Replace Words", difficulty: "Medium", link: "https://leetcode.com/problems/replace-words/" },
          { name: "Search Suggestions System", difficulty: "Medium", link: "https://leetcode.com/problems/search-suggestions-system/" },
          { name: "Longest Word in Dictionary", difficulty: "Medium", link: "https://leetcode.com/problems/longest-word-in-dictionary/" }
        ]
      },
      {
        id: "word-break-segmentation",
        name: "Word Break / Segmentation",
        description: "Use a trie for fast lookup combined with DP or backtracking for word segmentation.",
        problems: [
          { name: "Word Break", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/" },
          { name: "Word Break II", difficulty: "Hard", link: "https://leetcode.com/problems/word-break-ii/" },
          { name: "Concatenated Words", difficulty: "Hard", link: "https://leetcode.com/problems/concatenated-words/" },
          { name: "Word Search II", difficulty: "Hard", link: "https://leetcode.com/problems/word-search-ii/" }
        ]
      },
      {
        id: "bitwise-trie-xor",
        name: "Bitwise Trie / XOR",
        description: "Use a trie on binary representations to find maximum/minimum XOR or subset XOR.",
        problems: [
          { name: "Maximum XOR of Two Numbers in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" },
          { name: "Maximum XOR With an Element From Array", difficulty: "Hard", link: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/" },
          { name: "Find the Shortest Superstring (Bitmask)", difficulty: "Hard", link: "" }
        ]
      }
    ]
  },
  {
    id: "bit-manipulation",
    icon: "🔌",
    name: "Bit Manipulation",
    description: "Techniques that perform operations on data at the bit level.",
    subtopics: [
      {
        id: "basic-bit-operations",
        name: "Basic Bit Operations",
        description: "Use XOR/AND/OR/shift operations to detect single/missing numbers or count bits.",
        problems: [
          { name: "Single Number", difficulty: "Easy", link: "https://leetcode.com/problems/single-number/" },
          { name: "Single Number II", difficulty: "Medium", link: "https://leetcode.com/problems/single-number-ii/" },
          { name: "Single Number III", difficulty: "Medium", link: "https://leetcode.com/problems/single-number-iii/" },
          { name: "Number of 1 Bits", difficulty: "Easy", link: "https://leetcode.com/problems/number-of-1-bits/" },
          { name: "Counting Bits", difficulty: "Easy", link: "https://leetcode.com/problems/counting-bits/" },
          { name: "Missing Number", difficulty: "Easy", link: "https://leetcode.com/problems/missing-number/" },
          { name: "Reverse Bits", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-bits/" },
          { name: "Power of Two", difficulty: "Easy", link: "https://leetcode.com/problems/power-of-two/" },
          { name: "Sum of Two Integers (Bitwise Add)", difficulty: "Medium", link: "https://leetcode.com/problems/sum-of-two-integers/" }
        ]
      },
      {
        id: "subsets-bitmask",
        name: "Subsets / Bitmask",
        description: "Iterate through all subsets using bits to solve combinatorial or DP counting problems.",
        problems: [
          { name: "Subsets (Bitmask Approach)", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
          { name: "Partition to K Equal Sum Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/" },
          { name: "Smallest Sufficient Team", difficulty: "Hard", link: "https://leetcode.com/problems/smallest-sufficient-team/" }
        ]
      },
      {
        id: "advanced-xor",
        name: "Advanced XOR",
        description: "Use XOR properties to maximize or minimize the XOR over an array, subarray, or range.",
        problems: [
          { name: "Maximum XOR of Two Numbers in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/" },
          { name: "Total Hamming Distance", difficulty: "Medium", link: "https://leetcode.com/problems/total-hamming-distance/" },
          { name: "XOR Queries of a Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/xor-queries-of-a-subarray/" },
          { name: "Find the Original Array of Prefix XOR", difficulty: "Medium", link: "https://leetcode.com/problems/find-the-original-array-of-prefix-xor/" }
        ]
      }
    ]
  }
];
