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

