function* numberGenerator() {
  let num = 0;
   
    yield num;
    
    num = 1;

    yield num;
}

const gen = numberGenerator();

console.log(gen.next().done); // 0
console.log("afeter 1st yield")
console.log(gen.next().value); // 1
//console.log(gen.next().value); // 2