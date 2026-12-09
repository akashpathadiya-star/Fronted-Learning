let newName = document.getElementById('name'); // Return type is Object Bcoz every element is Object.
newName.textContent="Alex Johnson";
let newBio = document.getElementById('bio');
newBio.textContent='I am learning Js';
let upSkills = document.getElementById('skills');
upSkills.innerHTML='<p>My Skills:</p> <span class="badge">HTML</span> <span class="badge">CSS</span> <span class="badge">JavaScript</span>'
console.log(newBio.textContent);