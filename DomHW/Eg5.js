// 1. Select the profile element using `querySelector()`.
// 2. Read and print its ID using the `.id` property.
// 3. Change its ID to `"premiumProfile"` using the `.id` property.
// 4. Read and print its class name using `.className`.
// 5. Change its class name to `"profile premium"`.
// 6. Replace its class name with `"profile dark"`.
// 7. Print the final ID and class name.

let profile = document.querySelector('.profile');
console.log(profile.id);
profile.id = "PremiumProfile"
console.log(profile.className);
profile.className = ' profile premium';
profile.className = 'profile dark';
console.log(profile.id);
console.log(profile.className);


