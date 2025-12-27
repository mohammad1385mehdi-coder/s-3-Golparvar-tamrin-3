var humans =[
    {
    name: 'Alex',
    age: 30,
    jobs : ['doctor'],
    gender: 'male',
    hasCar: false,
    },
    {
    name: 'Maryam',
    age: 28,
    jobs:['developer','influencer'],
    gender: 'female',
    hasCar: true,
    }
]


var test1 =humans[0].age >18 && humans[1].age >18;

var test2 =humans[0].hasCar || humans[1].hasCar;
console.log(test2.length);
var test3 =[humans[0].jobs] || [humans[1].jobs];
console.log(test3.length);
 if (test1 && test2 && test3 ){
    console.log("They can get married");
 } else{
    console.log("They can not get married");
 }