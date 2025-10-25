var firstname = 'S. SarimAli'
var city = 'karachi'
var hello ='hello'
var country = 'Pakistan'
var first = 'My name is '
var last = 'Your name'
var store = 'ABC school'
var empty = ''
var num = '10'
var firstchar = 'Java'
var lastchar = 'Script'
var sent = 'I Love coding'
var variable = 'World'
var string =' My age is 17.'
var x ='5'
var y ='10'
var scrip = 'Javascript is fun'


console.log(firstname)
console.log(city)
console.log(hello + " " +firstname)
console.log(country)
console.log(first + ''+ last)
console.log(store.length)
console.log(empty.length)
console.log(hello+ ''+ num)
console.log(firstchar + lastchar)
console.log(sent.length)
console.log(hello + variable)
console.log(hello +""+ variable)
console.log(typeof string)
console.log(x + y)
console.log(Number(x) + y)
console.log(scrip.length)
console.log(first+firstname+string+""+sent)



// Get the button
const colorBtn = document.getElementById('colorBtn');

// Define some colors to choose from
const colors = ['#d30c0cff', '#00f57aff', '#03cc35ff', '#eebf05ff', '#820ecfff'];

// Function to change background color randomly
colorBtn.addEventListener('click', () => {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor;
});



