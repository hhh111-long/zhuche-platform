
let num=document.querySelector(".number");
let text=document.getElementById("pinglu");
let content=text.value;
console.log(text.value,num)
num.innerHTML=`${content.length}字/100字`;
text.addEventListener('change',function(){
    content=text.value;
    num.innerHTML=`${content.length}字/100字`
})
let button=document.querySelector("button");

    button.addEventListener("click",function(){
        let ping=document.querySelector(".dis");
        let text2=document.getElementById("pinglu");
        let content2=text2.value;
            let div=document.createElement("div");
            div.className="use"
            ping.appendChild(div)
            let p=document.createElement("p");
            p.innerHTML=content2;
            let img=document.createElement("img");
            img.src="./img/v2-4498189d705cce821348cad4d6031859_r.jpg";
            let span=document.createElement("span");
            span.className="name";
            span.innerHTML="寂寞一根烟";
            let hr=document.createElement("hr")
            div.appendChild(span);
            div.appendChild(img);
            div.appendChild(p);
            div.append(hr);
            // document.getElementById("pinglu").innerHTML="12";
            // num.innerHTML=`${text.innerHTML.length}字/100字`;
    })

