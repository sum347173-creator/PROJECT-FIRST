
// in js i work two different thing to use 1 i use if statement 
// 2. i use not if condition only write 1 line 
// console.log("hitesh")
// const buttons = document.querySelectorAll('.button');
// const body = document.querySelector('body');
// <------------------if condition--------------------------->
// buttons.forEach(function (button) {
//   console.log(button);
//   button.addEventListener('click', function (e) {
//     console.log(e);
//     console.log(e.target);
//     if (e.target.id === 'grey') {
//       body.style.backgroundColor = e.target.id;
//     }
//     if (e.target.id === 'white') {
//       body.style.backgroundColor = e.target.id;
//     }
//     if (e.target.id === 'blue') {
//       body.style.backgroundColor = e.target.id;
//     }
//     if (e.target.id === 'yellow') {
//       body.style.backgroundColor = e.target.id;
//     }

//  Clean version - no need for if statements!
// button.addEventListener('click', function(e) {
//     // e = the click event object
//     // e.target = the element that was clicked
//     // e.target.id = the id of clicked element

//     console.log(e)          // full event info
//     console.log(e.target)   // <div id="grey" class="button">
//     console.log(e.target.id)// "grey"
// })

const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function(button) {
    button.addEventListener('click', function(e) {
        body.style.backgroundColor = e.target.id;
    });
});