// const company = {
//   id: 1,
//   name: "CEO - Raj",
//   employees: [
//     {
//       id: 2,
//       name: "CTO - Aman",
//       employees: [
//         {
//           id: 5,
//           name: "Engineering Manager - Rahul",
//           employees: [
//             {
//               id: 9,
//               name: "Senior Developer - Karan",
//               employees: [
//                 { id: 13, name: "Developer - Mohit", employees: [] },
//                 { id: 14, name: "Developer - Arjun", employees: [] }
//               ]
//             },
//             {
//               id: 10,
//               name: "Senior Developer - Priya",
//               employees: [
//                 { id: 15, name: "Developer - Neha", employees: [] }
//               ]
//             }
//           ]
//         },
//         {
//           id: 6,
//           name: "Engineering Manager - Sneha",
//           employees: [
//             { id: 11, name: "Developer - Rohan", employees: [] },
//             { id: 12, name: "Developer - Simran", employees: [] }
//           ]
//         }
//       ]
//     },
//     {
//       id: 3,
//       name: "CFO - Vikram",
//       employees: [
//         {
//           id: 7,
//           name: "Finance Manager - Anjali",
//           employees: [
//             { id: 16, name: "Accountant - Dev", employees: [] }
//           ]
//         }
//       ]
//     },
//     {
//       id: 4,
//       name: "CMO - Meera",
//       employees: [
//         {
//           id: 8,
//           name: "Marketing Manager - Kabir",
//           employees: [
//             { id: 17, name: "Marketing Executive - Tara", employees: [] },
//             { id: 18, name: "Marketing Executive - Yash", employees: [] }
//           ]
//         }
//       ]
//     }
//   ]
// };

// let maxCount = "";
// let ans = "";


// function mysol(obj)
// {
//     console.log(obj.name);
//     let reportingEm=obj.employees;
//     if(maxCount < reportingEm.length)
//     {
//         maxCount=reportingEm.length;
//         ans=obj.name;
//     }
//     for(let i=0;i<reportingEm.length;i++)
//     {
//              mysol(reportingEm[i]);
//     }
// }
// mysol(company);
// console.log(maxCount, ans);



let student = [
    {name:'akash' , age:20},
    {name:'Prem' , age:50},
    {name:'raj' , age:40},
    {name:'manas' , age:90}, 
]
let transformedData = student.filter((student)=>student.age>30);
for(let i=0;i<transformedData.length;i++){
    console.log(transformedData[i].name); 
}

