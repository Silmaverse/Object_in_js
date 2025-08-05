// two ways of declaring objects {} the declaartion is called an object literal  both of these are empty objects
let users = {}
let schl = new Object();

// value adding multiword then keys will be quotation
users = {
    name: 'Aha',
    age: 20,
    sch: "abcd schl",
    "tomar address":"ekta jayga",
}
// adding a value
users.isAdmin = true;
// deleting a value
delete users.name;
// accesing a value
console.log(users.age);
// accessing a multiword value
console.log(users["tomar address"])

// computed value with square brackets means square brackets you can give the taken value 
let fruit = prompt("Which fruit to buy ?", "apple");
let bag = {
    [fruit]: 8,
}
alert(bag.apple);

// in case of undefined property in obj use in
let sal = {
    users:undefined
}
console.log(sal.users);
console.log("users" in sal);

// for loop in obj

let party= {
    theme: "black",
    main_course: "Hawa",
    drink: "mohito",
    dessert: "pineapple cake",
    
}
for (let val in party) {
    console.log(val);
    console.log(party[val])
}

// obj not copying by value copying by reference refer to same obj in memory address;
let partyclone = party
console.log(partyclone);

// cloning obj value by value

let clone = Object.assign({}, users);
console.log(clone);

// objects in object

let fruits = {
    summer: "mango",
    winter: "apple",
    rainy: "jam",
    allseason: {
        low: "sofeda",
        high:"naspoti",
    }
}
// the inside obj is also as a  reference passed;
let clonefruit = Object.assign({}, fruits);


// this refer to the object property

let user = {
    name: "anda",
    age: 35,
    schl: "Jnv",
    tumibol: function kibolbo() {
        return this.schl;
    }
}

console.log(user.tumibol);

// normally this refers to global object window
console.log(this);


// constructor function
function User(name) {
    this.name = name;
    this.isAdmin = false;
}

let nuser = new User("Jack");

alert(nuser.name); // Jack
alert(nuser.isAdmin); // false