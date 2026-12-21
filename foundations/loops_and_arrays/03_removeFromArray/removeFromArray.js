const removeFromArray = function(arr, ...valuesToRemove) {
    const newArr = arr.filter(item => !valuesToRemove.includes(item));
    return newArr;
};

// Do not edit below this line
module.exports = removeFromArray;
