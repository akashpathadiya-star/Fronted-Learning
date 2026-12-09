
let form = document.querySelector("#myForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.querySelector("#Name").value;
    let roll = document.querySelector("#number").value;
    let gender = document.querySelector('input[name="gender"]:checked').value;
   
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Gender:",gender);

     let formData=new FormData(event.target);
    const data=Object.fromEntries(formData.entries());
    console.log(data);

});
