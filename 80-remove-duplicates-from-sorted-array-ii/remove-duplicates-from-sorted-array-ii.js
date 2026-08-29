var removeDuplicates = function(nums) {
    let k = 0;

    for (let num of nums) {
        // We can always keep the first two elements.
        // After that, only keep num if it is different
        // from the element two positions behind.
        if (k < 2 || num !== nums[k - 2]) {
            nums[k] = num;
            k++;
        }
    }

    return k;
};