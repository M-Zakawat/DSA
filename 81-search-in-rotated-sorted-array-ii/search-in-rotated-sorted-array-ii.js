var search = function(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        // Found target
        if (nums[mid] === target) {
            return true;
        }

        // Duplicates: we cannot determine which side is sorted
        if (
            nums[left] === nums[mid] &&
            nums[mid] === nums[right]
        ) {
            left++;
            right--;
            continue;
        }

        // Left half is sorted
        if (nums[left] <= nums[mid]) {

            // Target lies inside the sorted left half
            if (
                nums[left] <= target &&
                target < nums[mid]
            ) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }

        } 
        // Right half is sorted
        else {

            // Target lies inside the sorted right half
            if (
                nums[mid] < target &&
                target <= nums[right]
            ) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return false;
};