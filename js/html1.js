let containerbottom1=document.querySelector(".containerbottom1");
let containerbottom2=document.querySelector(".containerbottom2");
let containerbottom3=document.querySelector(".container1");
let topgong=document.querySelectorAll(".topgong");
topgong[0].addEventListener("click",function(){
    containerbottom1.style.display="block";
    containerbottom2.style.display="none";
    containerbottom3.style.display="none";
});
topgong[1].addEventListener("click",function(){
    containerbottom1.style.display="none";
    containerbottom2.style.display="block";
    containerbottom3.style.display="none";
});
topgong[2].addEventListener("click",function(){
    containerbottom1.style.display="none";
    containerbottom2.style.display="none";
    containerbottom3.style.display="block";
});