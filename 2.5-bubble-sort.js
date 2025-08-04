var arr = [6,66,46,8,5,2,1];
var swapped = false;

for(let index = 0; index < arr.length - 1; index = index + 1){
swapped = false;
for(let j = 0; j < arr.length - index - 1; j = j + 1){

if(arr[j] > arr[j + 1]){
temp = arr[j];
arr[j] = arr[j + 1];
arr[j + 1] = temp;
swapped = true;}
}
}

console.log(arr)
