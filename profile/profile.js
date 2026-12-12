//my profile card
const firstName = "magda";
const lastNames = "chaduneli";
const isStudent = true;
let age = 19;
let sessionsDone = 1;

//გავლილი ლექციების რაოდენიობის გაზრდა
sessionsDone = sessionsDone + 1;

console.log(`
-------- MY PROFILE----------
FirstName: ${firstName}
LastNames: ${lastNames}
Age: ${age}
Student: ${isStudent}
Sessions completed: ${sessionsDone}`);

console.log("type of firstName", typeof firstName);
console.log("type of age", typeof age);
console.log("type of isStudent", typeof isStudent);
