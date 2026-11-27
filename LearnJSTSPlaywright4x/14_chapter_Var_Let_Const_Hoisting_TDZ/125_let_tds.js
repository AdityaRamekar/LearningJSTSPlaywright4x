{
    console.log(a);
    let a = 10;
}
/*ReferenceError: Cannot access 'a' before initialization

Enter Block
    |
    V
a is created
if a - > var -> defined
if a -> let -> no value
a has no value yet

console.log(a)//Error TDZ (let,const), Var => undefined
let a = 10;
    |
    V
a = 10;*/