let b1=document.querySelector(".b1");
let b2=document.querySelector(".b2");
let img=document.querySelectorAll(".sw img");
let box=document.querySelector(".sw");
let count=document.querySelector(".count");
let i=0;

count.innerHTML=`${i+1}/${img.length}`;
b1.addEventListener('click',function(){
    img[i].classList.add("active");
    if(i==0){
        i=img.length-1;
    }
    else{
    i--
    }
    img[i].classList.remove("active");
    count.innerHTML=`${i+1}/${img.length}`;

})

b2.addEventListener('click',function(){
    img[i].classList.add("active");
    if(i==img.length-1){
        i=0;
    }
    else{
    i++
    }
    img[i].classList.remove("active")
    count.innerHTML=`${i+1}/${img.length}`;
})

let timeid=setInterval(function(){
        b2.click();
        },1500)

box.addEventListener('mouseenter',function(){
    clearInterval(timeid);
})

box.addEventListener('mouseleave',function(){
    clearInterval(timeid);
    timeid=setInterval(function(){
        b2.click();
        },1000)
})
















let data =new Date();
let y=data.getFullYear()
let m=data.getMonth()
riqi(y,m);
if((m+1)>12){
    let n=0;
    riqi(y,n);
}
else
riqi(y,m);

function riqi(y,m){

    document.write(`
    <table class="weeks">
            <tr>
            <td>日</td>
            <td>一</td>
            <td>二</td>
            <td>三</td>
            <td>四</td>
            <td>五</td>
            <td>六</td>
            </tr>
    `)
    let day =new Date(y,m,0).getDate()
    let w= new Date(y,m).getDay()
    console.log(w)
    for(let d=1;d<=day;d++){
        if(w&&d==1){
            document.write(`<tr>
            <td colspan=${w}></td>`);
        }
        document.write(`<td>${d}</td>`);
        if(w==6){
            document.write(`</tr><tr>`);
        }
        else if(d==day){
            document.write(`</tr>`);
        }
        w=((w+1)>6)?0:w+1;
    }
    document.write(`</table>`)
}
