// Reverse a string without using built-in methods
let str='Reverse a string'
function reverseStr(str){
    let res=''
    for(let i=str.length-1; i>=0; i--){
        res+=str[i]
    }
    return res
}
console.log(reverseStr(str))

// Longest substring without repeating characters
let str1='abcabcbb'
function longestSubStr(str){
    let count=0
    let set= new Set()
    let left=0
    let startIndex=0
    for(let right=0; right<str.length; right++){
        // console.log(set, count, left, right)
        const data=str[right]

        while(set.has(data)){
            set.delete(data)
            left++
        }
        set.add(data)
        count=Math.max(count, (right-left+1))
        if((right-left+1)>count) startIndex=left
    }
    return [count, str.slice(startIndex,count)]
}
console.log(longestSubStr(str1))

// Anagram check
function anagramCheck(str1, str2){
    return str1.split('').sort().join('')===str2.split('').sort().join('')
}
console.log(anagramCheck('fairy tales', 'iryaf selta'))

// Group anagrams together
const strArr=["eat", "tea", "tan", "ate", "nat", "bat"]
function grpAnagram(strArr){
    let map=new Map()
    strArr.forEach((s,i) => {
        let key=s.split('').sort().join('')
        map.set(key,map.has(key)?[...map.get(key), s]:[s])
    });
    return [...map.values()]
}
console.log(grpAnagram(strArr))

// Palindrome check (with ignoring non-alphanumeric)
let str3='A man, a plan, a canal: Panama'
function checkPalindrome(str){
    const tStr=str.replace(/[^a-zA-Z0-9]+/g,'')
    return tStr.toLowerCase()===reverseStr(tStr).toLowerCase()
}
console.log(checkPalindrome(str3))

function checkPalindrome1(str){
    const tStr=str.replace(/[^a-zA-Z0-9]+/g,'').toLowerCase()
    let left=0
    let right=tStr.length-1
    while(left<right){
        if(tStr[left]!==tStr[right]) return false
        left++
        right--
    }
    return true
}
console.log(checkPalindrome1(str3))
// Implement string compression (aaabb → a3b2)
str='aaabb'
function compression(str){
    let map=new Map()
    for(let i of str){
        map.has(i)?map.set(i,(map.get(i)+1)):map.set(i,1)
    }
    let res=''
    for(let [k,v] of map.entries()) res+=`${k}${v}`
    return res
}
console.log(compression(str))

str='aaabbaa'
function compression1(str){
    let res='', count=1
    for(let i=1 ; i<=str.length; i++){
        if(str[i]===str[i-1]){
            count++
        }else{
            res+=`${str[i-1]}${count}`
            count=1
        }
    }
    return res
}
console.log(compression1(str))
// Find the first non-repeating character in a string
str="aabbccdeeff"
function firstNonRepeatChar(str){
    let map=new Map()
    for(let s of str){
        map.set(s,(map.get(s)||0)+1)
    }
    let res=-1
    for(let [k,v] of map) {
        if(v===1) return k
    }
    return -1
}
console.log(firstNonRepeatChar(str))

// Rotate an array (in-place)
let arr=[1, 2, 3, 8, 5, 6, 7]
//[5, 6, 7, 1, 2, 3, 8]
function rotateArr(arr,k){
    for(let i=0 ; i<k;i++){
        for(let j=arr.length-1; j>0;j--){
            arr[j-1]=arr[j-1]+arr[j]
            arr[j]=arr[j-1]-arr[j]
            arr[j-1]=arr[j-1]-arr[j]
        }
        // console.log(arr)
    }
    return arr
}
console.log(rotateArr(arr,3))
//Optimise solution
arr=[1, 2, 3, 8, 5, 6, 7]
function reverseArr(arr, start, end){
    while(start<end){
        [arr[start],arr[end]]=[arr[end],arr[start]]
        start++
        end--
    }
    return arr
}
function rotateArr1(arr,k){
    reverseArr(arr,0,arr.length-1)
    reverseArr(arr,0,k-1)
    reverseArr(arr,k,arr.length-1)
    return arr
}
console.log(rotateArr1(arr,3))

// Merge intervals (the one you solved 🚀)
let interval=[[1,3],[2,6],[4,9],[8,10],[15,18]]

function mergeInterval(interval){
    let res=[]
    function merge(arr){
        let ps=-1, pe=-1
        for(let i of arr){
            if(i[0] < pe){
                pe=i[1]
                res.pop()
                res.push([ps,pe])
                continue
            }else{
                res.push(i)
            }
            ps=i[0]
            pe=i[1]
        }
    }
    merge(interval)
    return res
}
console.log(mergeInterval(interval))
// Insert interval into sorted non-overlapping intervals

interval = [[1,10]]
let newInterval = [2,8]
function mergeIntervalAndInsert(interval,newInterval){

    let [s,e]=newInterval
    let res=[]
    interval=[...interval, newInterval].sort((a,b)=>a[0]-b[0])
    let[ps,pe]=interval[0]
    for(let i of interval){
        if(i[0]<=pe){
            pe=Math.max(pe,i[1])
            res.pop()
            res.push([ps,pe])
            continue
        }
        res.push(i)
        ps=i[0]
        pe=Math.max(pe,i[1])
    }
    return res
}
console.log(mergeIntervalAndInsert(interval,newInterval))

// Maximum subarray sum (Kadane’s Algorithm)
let numArr=[-2,1,-3,4,-1,2,1,-5,4]
function maxSubArrSum(numArr){
    let curSum=0
    let maxSum=-Infinity
    let start=0, tempStart=0, end=0
    let index=0
    for(let i of numArr){
        if(i>curSum+i){
            tempStart=index
        }
        curSum=Math.max(i,curSum+i)
        if(curSum>maxSum){
            start=tempStart
            end=index
        }
        maxSum=Math.max(curSum,maxSum)
        index++
    }
    return {maxSum,subArr:numArr.slice(start,end)}
}
console.log(maxSubArrSum(numArr))

// Find missing number in array (1…n)
numArr=[1,2,3,4,5]
function findMissingNum(numArr){
    let n=numArr[numArr.length-1]
    let sum=(n*(n+1)/2)
    let tempSum=0
    numArr.forEach(i=>tempSum+=i)
    console.log(sum, tempSum)
    return sum-tempSum
}
console.log(findMissingNum(numArr))
// 2-sum, 3-sum, 4-sum problems

let nums = [2, 7, 11, 15], target = 9
function twoSum(nums, target){
    let map=new Map()
    let res=[]
    for(let n of nums){
        if(map.has(n)){
            res.push([map.get(n),n])
            continue
        }
        map.set(target-n,n)
    }
    return res
}
console.log(twoSum(nums, target))