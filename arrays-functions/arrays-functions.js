/////////////////1////////////////
function firstAndLast(arr1){
    let first1 = arr1[0];
    let last1=arr1.slice(-1)[0];

    return [first1,last1]
}

let ar1=[1,2,3,4,5];
console.log(firstAndLast(ar1));

////////////////////2////////////////
function removeMiddle(arr2){
    arr2.splice(arr2.length/2, 1);

    return arr2;
}

let ar2=[1,2,3,4,5];
console.log(removeMiddle(ar2));

//////////////////3///////////////
function swapFirstLast(arr3){
    
    let temp3=arr3[0];
    arr3[0]=arr3[arr3.length -1];
    arr3[arr3.length -1] = temp3;

    return arr3;
}

let ar3=[1,2,3,4,5];
console.log(swapFirstLast(ar3));

/////////////////4/////////////
function insertAtMiddle(arr4,value4){
    arr4.splice(arr4.length /2, 0,value4)

    return arr4;
}

let ar4=[1,2,3,4];
console.log(insertAtMiddle(ar4,10))

/////////////////////5/////////////////
function duplicateArray(arr5){
    let result5=arr5.concat(arr5);

    return result5;
}

let ar5=[1,2,3];
console.log(duplicateArray(ar5));

///////////////////6////////////////
function removeDuplicates(arr6){
    let notDup=[];

    for(let num of arr6){
        if (!notDup.includes(num)){
            notDup.push(num);}
    }

    return notDup;
}

let ar6=[1,2,2,3,4,4,5];
console.log(removeDuplicates(ar6));

/////////////7////////////////
function findSecondLargest(arr7){
   let notDup7= removeDuplicates(arr7);
    notDup7.sort((a,b) => b-a);
    
    
    return notDup7[1];
}

let ar7=[4,9,2,10,10,6];
console.log(findSecondLargest(ar7));

///////////////////8///////////////
function findSecondSmallest(arr8){
    let notDup8= removeDuplicates(arr8);
    notDup8.sort((a,b) => a-b);
    
    
    return notDup8[1];
}

let ar8=[4,9,2,10,10,6];
console.log(findSecondSmallest(ar8));

//////////////////9/////////////////
function removerGreaterThan(arr9, value){
    let filtered9= arr9.filter(val => val < value)

    return filtered9;
}

let ar9=[10,5,20,3,8];

console.log(removerGreaterThan(ar9,10));

///////////////10//////////////
function removeLessThan(arr10, value10){
    let filtered10=arr10.filter(val => val > value10)

    return filtered10;
}
let ar10=[10,5,20,3,80];

console.log(removeLessThan(ar10,10));

////////////////11////////////
function countOccurrences(arr11,value11){
    let match11= arr11.filter(item11=> item11 ===value11)

    return match11.length;
}

let ar11 = [1,2,3,2,4,2];
console.log(countOccurrences(ar11, 2));

///////////////12/////////////
function arrayIntersection(arr12,aarr12){
    return arr12.filter(item12 => aarr12.includes(item12));
}

let ar12=[1,2,3,4];
let aar12=[3,4,5,6];
console.log(arrayIntersection(ar12,aar12));

/////////////////13///////////////
function arrayDifference(arr13,aarr13){
    return arr13.filter(item13 => !aarr13.includes(item13));
}

let ar13=[1,2,3,4];
let aar13=[3,4,5,6];
console.log(arrayDifference(ar13,aar13));

/////////////////14////////////////
function uniqueMerge(arr14,aarr14){
    let merge14=arr14.concat(aarr14);

    let unique14=[];

    for (let element of merge14) {
        if(!unique14.includes(element)){
            unique14.push(element)
        }
    }

    return unique14;
}

console.log(uniqueMerge([1,2,3],[3,4,5]));

///////////////15/////////////
function removeNegativeNumbers(arr15){
    return arr15.filter(item15 => item15>0)
}

console.log(removeNegativeNumbers([5,-2,10,-3,7]));

////////////////16//////////////
function wordsLongerThan(arr16,length16){
    return arr16.filter(item16 => item16.length>length16 )
}

console.log(wordsLongerThan(["alex","mohammad","ali","sara"],4));

////////////////17////////////
function countLetterInWords(arr17,letter17){
    let match17= arr17.filter(word17 => word17.includes(letter17));

    return match17.length;
}

console.log(countLetterInWords(["apple","banana","car","dog"],"a"));

///////////18/////////////
function removeShortWords(arr18,length18){
    return arr18.filter(item18=> item18.length>length18 )
}

console.log(removeShortWords(["alex","mohammad","ali","sara"],3));

////////////////19//////////
function findLongestWord(arr19){
    arr19.sort((a,b) => b.length - a.length);

    return arr19[0];
}
console.log(findLongestWord(["alex","mohammad","ali","sara"]));

///////////////20///////////
function findShortestWord(arr20){
    arr20.sort((a,b) => a.length - b.length);

    return arr20[0];
}

console.log(findShortestWord(["alex","mohammad","ali","sara"]));

///////////////21///////////
function sortByLength(arr21){
    arr21.sort((a,b) => a.length - b.length);

    return arr21;

}
console.log(sortByLength(["apple","hi","banana"]));

///////////////////22///////////
function removeEverySecond(arr22){
    return arr22.filter((item22,index22) => index22 % 2 ===0);
}

console.log(removeEverySecond([1, 2, 3, 4, 5, 6]));

////////////23////////////
function sumEvenNumbers(arr23){
    return arr23.filter(num23 => num23 %2===0).reduce((sum23,num23)=> sum23+num23,0);
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));

/////////////24////////////
function sumOddIndex(arr24){
        return arr24.filter((item24,index24) => index24 % 2 !==0).reduce((sum24,num24)=> sum24+num24,0);

}

console.log(sumOddIndex([1, 2, 3, 4, 5, 6]));

///////////////25////////////
function reverseWithoutReverse(arr25){
    let rever25=[];

    for(let item25 of arr25){
        rever25.unshift(item25);
    }
    return rever25;
}

console.log(reverseWithoutReverse([1, 2, 3, 4]));

////////////////26/////////////
function findMissingNumber(arr26){
    arr26.sort((a,b) => a-b);

    for(let i=0; i<arr26.length; i++){
        if (arr26[i] != i+1){
            return i+1;
        }
    }
}

console.log(findMissingNumber([1, 2, 3, 5, 6]));

/////////////////////27///////////
function pairSum(arr27,target27){
    for (let i =0; i<arr27.length; i++){
        let current = arr27[i];
        let partner = target27 - current;

        if (arr27.slice(i+1).includes(partner)){
            return[current, partner];
        }
    }
    return "no pair is found";
}

console.log(pairSum([2, 7, 11, 15], 9));

////////////28//////////
function rotateArray(arr28, steps){
    let k = steps % arr28.length;

    let endPart = arr28.slice(-k);
    let startpart= arr28.slice(0,arr28.length -k);

    return endPart.concat(startpart);
}

console.log(rotateArray([1, 2, 3, 4, 5], 3));

////////////29////////////////
function chunkArray(arr29,size){
    let result29 =[];

    for (let i=0; i<arr29.length; i+=size){
        let chunk =arr29.slice(i,i+size);
        result29.push(chunk);
    }

    return result29;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6], 2));

/////////////30//////////////
function groupByLength(arr30){
    let result30 ={};

    for (let word of arr30){
        let len =word.length;
        if (!result30[len]){
            result30[len]=[];
        }

        result30[len].push(word);
    }
    return result30;
}

let words=["hi", "cat", "dog", "apple"];
console.log(groupByLength(words));
