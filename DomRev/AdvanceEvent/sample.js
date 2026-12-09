let arr1 = ['a','k','l','k','i','p','o'];
let arr2 = ['p','y','r'];
function Comm(arr1,arr2){
    let s = new Set();
    for(let i =0;i<arr1.length;i++){
        s.add(arr1[i])
    }
    for(let j=0;j<arr2.length;j++){
        if(s.has(arr2[j])){
            return true;
        }
    }
    return false
}
let ans = Comm(arr1,arr2);
console.log(ans); 