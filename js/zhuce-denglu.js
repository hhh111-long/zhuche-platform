let box1=document.querySelector(".box1");
let box2=document.querySelector(".box2");
let k1=document.querySelector(".k1");
let k2=document.querySelector(".k2");
k1.addEventListener("click",function(){
    box1.style.display="block";
    box2.style.display="none";
    document.querySelector(".zhuce-denglu img").src="./img/a4c95fa0348c2929cb3f380a96bc0938.jpg";
});
k2.addEventListener("click",function(){
    box2.style.display="block";
    box1.style.display="none";
    document.querySelector(".zhuce-denglu img").src="./img/ac52cc86604fe1f77724afbdedb024da.jpg";
})

let user=document.getElementById("user");
let pass=document.getElementById("password");
let pa1=document.querySelector(".box1").children[0];
let reg1=/^[a-zA-Z]{1}[a-zA-Z0-9]{1,12}$/;//昵称
let reg2=/^[a-zA-Z0-9]{6,16}$/;//密码
let reg3=/^[0-9]{5,11}$/
user.addEventListener("blur",function(){
    let content1=user.value;
    if(!reg1.test(content1)){
        let p=document.createElement("p");
        p.innerHTML="用户名不能以数字开头";
        let b1=document.querySelector(".b1");
        pa1.insertBefore(p,b1);
    }
})
user.addEventListener("focus",function(){
    let pa1=document.querySelector(".box1 form");
    let p=document.querySelectorAll(".box1 form p");
    console.log(p);
    for(let i=0;i<2;i++)
    pa1.removeChild(p[i])
})
pass.addEventListener("blur",function(){
    let content2=pass.value;
    if(!reg2.test(content2)){
        let p=document.createElement("p");
        p.innerHTML="密码不得低于6位或超过16位";
        let b2=document.querySelector(".b2");
        pa1.insertBefore(p,b2)
    }
})


//注册的验证
let user2=document.getElementById("username");
let pass2=document.getElementById("password2");
let passwordcheck=document.getElementById("passwordcheck");
let phone=document.getElementById("phone");
let pa2=document.querySelector(".box2 form");
user2.addEventListener("blur",function(){
    let content1=user2.value;
    console.log(content1);
    if(!reg1.test(content1)){
        let p=document.createElement("p");
        p.innerHTML="用户名不能以数字开头";
        let b3=document.querySelector(".b3");
        pa2.insertBefore(p,b3);
    }
})
pass2.addEventListener("blur",function(){
    let content2=pass2.value;
    if(!reg2.test(content2)){
        let p=document.createElement("p");
        p.innerHTML="密码不得低于6位或超过16位";
        let b4=document.querySelector(".b4");
        pa2.insertBefore(p,b4);
    }
})
passwordcheck.addEventListener("blur",function(){
    let content3=passwordcheck.value;
    let content2=pass2.value
    if(content3!==content2){
        let p=document.createElement("p");
        p.innerHTML="密码输入不一致";
        let b5=document.querySelector(".b5");
        pa2.insertBefore(p,b5);
    }
})
phone.addEventListener("blur",function(){
    let content4=phone.value;
    if(!reg3.test(content4)){
        let p=document.createElement("p");
        p.innerHTML="手机号不得低于5位或超过11位";
        let b6=document.querySelector(".b6");
        pa2.insertBefore(p,b6);
    }
})

