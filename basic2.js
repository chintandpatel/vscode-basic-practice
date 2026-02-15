let marks = [100,20,30,40,50,60];

//console.log(marks[2]);

marks[4] = 500;
let sum = 0;
for(let a=0;a<=marks.length-1;a++){
   // console.log(marks[a]);
    sum = sum + marks[a];
    

}
console.log(sum);

let output = marks.map(x=>x*2);
let op = marks.filter(z=>z>25);

console.log(output);
console.log(op);

let ops = marks.reduce((sum,mark)=>sum+mark,0);
console.log(ops);

let short = marks.sort

console.log("sorted "+(marks.sort));
// marks.push(70);
// console.log(marks);

// marks.pop();
// console.log(marknos);

// marks.unshift(01);
// console.log(marks);

// console.log(marks.includes(100));
// console.log(marks.includes(10));