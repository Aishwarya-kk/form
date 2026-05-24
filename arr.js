let a=[1,2,3,4,5,6,7,8,9];

a.push(10);
console.log(a.push(10));
console.log(a.pop());
console.log(a.unshift(0));
console.log(a.shift());
console.log(a.slice(0,3));
console.log(a.splice(1,1,56));
console.log(a.indexOf(3));
console.log(a.includes(56));
console.log(a.forEach(num=>num*num));
console.log(a.map(num=>{
    num*num;
}))
console.log(a.reverse());
console.log(a.join());