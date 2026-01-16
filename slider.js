const imagesArr = [
  "image-daniel.jpg",
  "image-jeanette.jpg",
  "image-jonathan.jpg",
  "image-kira.jpg"
]
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const slider = document.querySelector(".slider");
const img = document.querySelector("img");

let count = 0

right.addEventListener("click", () => {
  if (count == 1800) {
    count = 0
  } else {
    count += 600
  }
  slider.Style.translate = `-${count}px 0px `
}
)
left.addEventListener("click", () => {
  if (count == 0) {
    count = 1800
  } else {
    count -= 600
  }
  slider.style.translate = `-${count}px 0px`
})
//slider
//const imagesArr  =  [
// "image-daniel.jpg",
//"image-jeanette.jpg",
//"image-jonathan.jpg",
//];
//const left = document.querySelector(".left");
//const right = document.querySelector(".right");
//const slider = document.querySelector(".slider");
//const img = document.querySelector("img");



//let count = 0

//right.addEventListener("click" , () =>{
//if (count == 600){
// count = 0
//}else{
//  count += 300
//}
//slider.Style.translate = `-${count}px 0px`
//}
//)
//left.addEventListener("click" , () =>{
// if(count == 0){
//  count = 600
//}else{
//   count -= 300
//}
//slider.style.translate = `-${count}px 0px`
//}
//)

 //Background color changer2
   // create an array of 5 colors(E.G "red", "blue"...)
   // Add a button: "change color"when clicked
    //.pick the next color in the array
    //.apply it to the page background
   // .wrap when you hit the end
    const myArray = ["red", "blue", "green" ,"purple" ,"orange,"]
      
/* image switcher 1
   create an array of image URLS , create *two button* "Next" and "Previous"
   .Requirements
   .show one image at a time
   .clicking "Next" changes to the next image
   .clicking "Previous" changes to the prvious image
   .wrap around when reaching start/end
   (basicall your slider but simplified)
*/

/* Background color changer2
    create an array of 5 colors(E.G "red", "blue"...)
    Add a button: "change color"when clicked
    .pick the next color in the array
    .apply it to the page background
    .wrap when you hit the end
  */
 /* Quate Rotator 3
  create an array of 6 short quotes
  add
    . A <p> to display the quote
    . A button "show Next Quote"
    when clicked
    .move to the next quote using an index
    .update the paragraph with the new quote
    .restart when the end is reached
*/
/* Number list Generator 4
   create an empty <ul> in HTML
   Add a button "Add number"
   when clicked
   .push the next number into an array(start from 1)
   .Display the updated array inside the <ul> using a loop
   . every new number should create a new <li>
  */
 /* String input saver 5
 create
 .A text <input>
 . A Button "save"
 .A <div> to display saved items
    make an array called messages
    when the button is clicked
    . save the input value into the array
    .clear the input
    .re- render all items in the <div> using a loop

 Simple Counter with DOM 6
    Make
    . A <p> showing the number\
    . Two button "+" and "-"
    when + is called
    .increase count by 1
      when - is clicked
    . Decrease count by 1
    Bonus
    .Dont allow it to go below zero
    .change the text color to green when increased ,red when decreasing

 Tab switcher (basic DOM + loops) 7
    create three <div> sections
    . Home
    . About
    .Contact
    when you click a button
     .hide all sections using a loop
     .show the one matching the clicked button
     .change it background color

Simple Carousel (slider lite) 8
  create a container with *3 imgaes in a row (side by side)
  Add two buttons
  .<
  .>
  use a count value to move the container horizontally with
  slider.style.translate= `-${count}px`
   
  Rules
    . Move 300px per click
    . wrap when at the end or beginning
    
 Password show/hide 9
 create
 .<input type="password">
 . A checkbox "show password"
 when the checkbox is clicked
 .if checked n change input type to "text"
 . if unckecked n change back to "password"

Random selector 10
 create an array of 10 names
 Add a button: "pick Random"
 when clicked
 .pick a random name using
  math.random()
 .display it in a <p>
 */