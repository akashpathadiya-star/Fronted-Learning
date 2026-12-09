    // const taskInput = document.getElementById("task-input");
    // const addBtn = document.getElementById("add-btn");
    // const taskList = document.getElementById("task-list");
   
    // // {
    // //   key1-> breakfast,
    // //   key2-> running,
    // // }

    
    // // {
    // //    entries->[breakfast,running,]
    // // }
     
    // localStorage.setItem("entries" ,JSON.stringify([]));
    // function addTask() {
    //   const text = taskInput.value.trim();
    //   if (!text) return;
    //   const li = document.createElement("li");
    //   li.className = "task-item";
    
    //   const span = document.createElement("span");
    //   span.className = "task-text";
    //   span.textContent = text;

    //   span.addEventListener("click", () => {
    //     li.classList.toggle("completed");
    //   });
    //   const deleteBtn = document.createElement("button");
    //   deleteBtn.type = "button";
    //   deleteBtn.className = "delete-btn";
    //   deleteBtn.textContent = "Delete";

    //   deleteBtn.addEventListener("click", () => {
    //     li.remove();
    //   });   
    //   li.appendChild(span);
    //   li.appendChild(deleteBtn);
    //   taskList.appendChild(li);

    //   taskInput.value = "";
    //   taskInput.focus();
    // }
    // addBtn.addEventListener("click", addTask);
    // taskInput.addEventListener("keydown", (e) => {
    //   if (e.key === "Enter") addTask();
    // });


























// let inp = document.getElementById('input');
// let btn = document.getElementById('btn');

// inp.addEventListener('input',(event) =>{
//   localStorage.setItem('input', inp.value)
// })
// inp.value = localStorage.getItem('input');
// btn.addEventListener('click',function(event){
//   localStorage.removeItem('input')
//   inp.value='';
// })





























function sampleObj(arr1,arr2) {
    let n=arr1.length;
    for(let  i=0;i<arr1.length;i++){
        this[arr1[i]]= arr2[n-i-1]
    }
}
let s1 = new sampleObj([1,2,3],['A','B','C'])
console.log(s1);
//sampleObj { '1': 'A', '2': 'B', '3': 'C' }
//sampleObj { '1': 'C', '2': 'B', '3': 'A' }
