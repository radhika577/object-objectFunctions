// function displayObj(){
//     let laptop={
//         l_name:"Dell",
//         l_price:120000,
//     };
//     console.log("Laptop Name : ",laptop.l_name)
//     console.log("Laptop Name : ",laptop.l_price)
// }
// displayObj()


//pass the student object as argument to the function and access the data within the function
// function studentDet(std){
//     console.log("Student Name : ",std.name)
//     console.log("Age : ",std.age)
//     console.log("Course : ",std.course)
// }  
// let student={
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//     };
// studentDet(student)


//write the code to pass the object as input and return the object
// function studentDet(stud){
//     return stud.name
// }  
// let student={
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//     };
// let myName=studentDet(student)
// console.log(myName)
    

// function studentDet(stud){
//     return stud.name
// }  
// let myName=studentDet({
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//     });
// console.log(myName)

//---------------------------------------------------------------------------------------------

//Nested object inside function

////pass the student object as argument to the function and access the data within the function
// function studentDet(std){
//     console.log("Student Name : ",std.name)
//     console.log("Age : ",std.age)
//     console.log("Course : ",std.course)
//     console.log("Area : ",std.address.area)
//     console.log("City: ",std.address.city)
//     console.log("State: ",std.address.State)

// }  
// let student={
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//         address:{
//           area:"Kukatpally",
//           city:"Hyderabad",
//           State:"Telangana"
//         },
//     };
// studentDet(student)


//write the code to pass the object as input and return the object

// function studentDet(std){
//     return std.address.city

// }  
// let student={
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//         address:{
//           area:"Kukatpally",
//           city:"Hyderabad",
//           State:"Telangana"
//         },
//     };
// let details=studentDet(student)
// console.log(details)


// function studentDet(std){
//     return std.address.city

// }  

// let details=studentDet({
//         name:"Hero",
//         age:21,
//         course:"Frontend",
//         address:{
//           area:"Kukatpally",
//           city:"Hyderabad",
//           State:"Telangana"
//         },
//     });
// console.log(details)

//---------------------------------------------------------------------------------------------
//Functions in Objects

// let person={
//     name:"Hero",
//     myfunc1: function (){
//         console.log("I am Annonymous Function")
//     },
//     myfunc2: () => {
//          console.log("I am Arrow Function")
//     },
//     myfunc3: function abc(){
//         console.log("I am Named Function")
//     }
// };
// console.log(person.name)
// person.myfunc1()
// person.myfunc2()
// person.myfunc3()


// let person={
//     name:"Hero",
//     myfunc1: function (){
//         return "Hello"
//     },
// }
// console.log(person.myfunc1())


// let person={
//     name:"Hero",
//     myfunc1: function (msg){
//         return msg
//     },
// }
// console.log(person.myfunc1("Hello Innomatics"))

// let person={
//     name:"Hero",
//     myfunc1: msg =>  msg,
//     }

// console.log(person.myfunc1("Hello FullStack"))

// let person={
//     name:"Hero",
//     age:21,
//     course:"FullSatck",
//     displayDet: function  (){
//           console.log("Name : ",person.name)
//           console.log("Age : ",person.age)
//           console.log("Course : ",person.course)
//     },
// }
// person.displayDet()


let person={
    name:"Hero",
    age:21,
    course:"FullSatck",
    displayDet1: function  (){
          console.log("Name : ",this.name)
          console.log("Age : ",this.age)
          console.log("Course : ",this.course)
    },
    displayDet2: function  details(){
          console.log("Name : ",this.name)
          console.log("Age : ",this.age)
          console.log("Course : ",this.course)
    },
    displayDet3: () => {
          console.log("Name : ",this.name)
          console.log("Age : ",this.age)
          console.log("Course : ",this.course)
    },
    
}
person.displayDet1()
person.displayDet2()
person.displayDet3()
