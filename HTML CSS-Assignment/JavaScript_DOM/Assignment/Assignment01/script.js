const para=document.getElementById("para")
const btn=document.getElementById("btn")
btn.addEventListener("click", function(){
    para.innerHTML="Work Done!"
})

const heading=document.getElementById("heading")
const btn2=document.getElementById("btn2")
btn2.addEventListener("click",function(){
    heading.style.color="white";
    heading.style.fontSize="48px";
    heading.style.backgroundColor="yellow";
})

const text=document.getElementById("text")
const btn3=document.getElementById("btn3")
let count=0
btn3.addEventListener("click", function(){
    if (count%2==0){
         text.innerHTML="Changed";
    text.style.color="red";
    }
    else{
        text.innerHTML="Original";
        text.style.color="black"
    }
   
    count++
})

const input = document.getElementById("input");
const counter = document.getElementById("counter");

input.addEventListener("input", function () {
  const length = input.value.length;

  counter.innerHTML = "Characters: " + length;

  if (length > 40) {
    counter.style.color = "red";
  } else {
    counter.style.color = "black";
  }
});
