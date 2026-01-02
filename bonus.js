/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function(arr, k) {
    let missingNum = [];

for (let i = 1; i < 50; i++){

    if (arr.includes(i) == true){
        continue;
    }else{
        missingNum.push(i);
    }


}

return missingNum[k-1];
};