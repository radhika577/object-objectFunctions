//let marks={
//     hero1:96,
//     hero2:90,
//     hero3:99,
//     hero4:94
// }
// let highest=0
// let topper=""
// for(let key in marks){
//     if(marks[key]>=highest){
//         highest=marks[key]
//         topper=key
//     }
// }
// console.log("Highest Marks :",highest);
// console.log(`Topper ${topper} Highest Score : ${highest}`);

//-------------------------------------------------------------------------------------------------
// let student={
//     hero1:25,
//     hero2:95,
//     hero3:65,
//     hero4:34,
// }
// let passedStud={}
// for(let key in student){
//     if(student[key]>35){
//         passedStud[key]=student[key]
//     }
// }
// console.log(passedStud);

//-------------------------------------------------------------------------------------------------
// let arr=["Hero","Zero","Abc","Inno"]
// for(let i=0;i<=arr.length-1;i++){
//     let s=arr[i]
//     rev=""
//     for(let j=s.length-1;j>=0;j--){
//          rev=rev+s.charAt(j)
//     }
//     console.log(rev);
     
// }

//--------------------------------------------------------------------------------------------------
//palindrome
// let myArr=["Madam","MOM","dad","Hero","level","Inno"]
// for(let i=0;i<=myArr.length-1;i++){
//     let s=myArr[i]
//     let rev=""
//     for(let j=s.length-1; j>=0;j--){
//         rev=rev+s.charAt(j)
//     }
//     if(rev===s){
//         console.log(s);
        
//     }
// }

//---------------------------------------------------------------------------------------------------
// let arr=["hero","abc","xyz"]
// for(let i=0;i<=arr.length-1;i++){
//     let s=arr[i]
//     let up=""
//     for(let j=0;j<=arr.length-1;j++){

//     }
// }

//-------------------------------------------------------------------------------------------------
// let str="Welcome to javascript"
// count=1
// for(let i=0;i<=str.length-1;i++){
//     if(str.charAt(i)===" "){
//         count++
//     }
// }
// console.log("Count of words =",count);


//--------------------------------------------------------------------------------------------------- 
// let oldstr="Welcome to javascript"
// let str=oldstr+" "
// let s=""
// let count=0
// for(let i=0;i<=str.length-1;i++){
    
//     if(str.charAt(i)!==" "){
//       s=s+str.charAt(i)
//       count++
//     } else{
//         // console.log(`${s} : ${s.length}`);
//         console.log(`${s} : ${count}`);
//         s=""
//         count=0
//     } 
// }

//--------------------------------------------------------------------------------------------------

//reversing a string and storing it in new array
// let arr=["Hero","level","Zero","Abc","Inno","dad"];
// let revArr=[];
// for(i=0;i<=arr.length-1;i++){
//     let s=arr[i]
//     let rev=""
//     for(j=s.length-1;j>=0;j--){
//          rev=rev+s.charAt(j)
//     }
//     revArr[i]=rev
// }
// console.log(revArr);
//----------------------------------------------------------------------------------------------------
//finding palindrome and storing in new array
// let arr=["Hero","level","Zero","Abc","Inno","dad"];
// let palArr=[]
// for(i=0;i<=arr.length-1;i++){
//     let s=arr[i]
//     let rev=""
//     for(j=s.length-1;j>=0;j--){
//         rev=rev+s.charAt(j)
//     }
//     if(rev==s){
//         palArr[palArr.length]=s
//     }
// }
// console.log(palArr);
//----------------------------------------------------------------------------------------------------
//coverting to uppercase store in new array
// let arr=["Hero","level","Zero","Abc","Inno","dad"];
// let upArr=[]
// for(i=0;i<=arr.length-1;i++){
//     let s=arr[i]
//     up=""
//     for(j=0;j<=s.length-1;j++){
//         let ch=s.charCodeAt(j)
//         if(ch>=97 && ch<=122){
//              ch=ch-32
//     }
//     up=up+String.fromCharCode(ch)
//     }
//     upArr[upArr.length]=up
// }
// console.log(upArr);

//------------------------------------------------------------------------------------------------
//counting vowels

// let arr = ["Hero", "level", "Zero", "Abc", "Inno", "dad"];
// for (let i = 0; i <= arr.length - 1; i++) {
//     let s = arr[i];
//     let count = 0;

//     for (let j = 0; j <= s.length - 1; j++) {
//         let ch = s.charAt(j);

//         if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" ||
//             ch == "A" || ch == "E" || ch == "I" || ch == "O" || ch == "U") {
//             count++;
//         }
//     }
//     console.log(s + " = " + count);
// }
//-------------------------------------------------------------------------------------------------
//counting vowels store in an object
// let arr = ["Hero", "level", "Zero", "Abc", "Inno", "dad"];
// let obj={}
// for (let i = 0; i <= arr.length - 1; i++) {
//     let s = arr[i];
//     let count = 0;

//     for (let j = 0; j <= s.length - 1; j++) {
//         let ch = s.charAt(j);

//         if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" ||
//             ch == "A" || ch == "E" || ch == "I" || ch == "O" || ch == "U") {
//             count++;
//         }
//     }
//     obj[s]=count
// }
// console.log(obj);
//----------------------------------------------------------------------------------------------------
// count in the words and storing in object
// let oldstr="Welcome to javascript"
// let str=oldstr+" "
// let s=""
// let count=0
// let obj={}
// for(let i=0;i<=str.length-1;i++){
    
//     if(str.charAt(i)!==" "){
//       s=s+str.charAt(i)
//       count++
//     } else{
//         obj[s]=count
//         s=""
//         count=0
//     } 
// }
// console.log(obj);







