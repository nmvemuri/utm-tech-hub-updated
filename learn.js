const orgName = "UTM Tech Hub";
const orgCity = "Austin";
let visitorCount = 0;

visitorCount = 150;

console.log(orgName);
console.log(orgCity);
console.log(visitorCount);

const siteName = "UTM Tech Hub";  // String  — text, always in quotes
const donationAmount = 25;         // Number  — no quotes, math works on it
const isLive = true;               // Boolean — only ever true or false

console.log(donationAmount + 10);  // prints 35
console.log(donationAmount * 2);   // prints 50

const donor = {
    name: "Neil",
    age: 50,
    amount: 34
};

console.log(donor.name);
console.log(donor.age);

console.log(donor.name + " donated $" + donor.amount)