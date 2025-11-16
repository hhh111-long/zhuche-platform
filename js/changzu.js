//照片渲染
let img=document.querySelectorAll(".carlist img");
for(let i=0;i<16;i++){
    img[i].src=`./img/changzu${i+1}.jpg`;
}
let data2 = [
    {
        src :"./img/changpic1.jpg",
        p :"比亚迪 唐 2.0T 自动挡",
        span :"沪F***32 5.0分",
        price :"3720元/月均"
    },
    {
        src :"./img/changpic2.jpg",
        p :"宝马 X1 1.5T 自动挡",
        span :"苏B***32 5.0分",
        price :"4950元/月均"
    },
    {
        src :"./img/changpic3.jpg",
        p :"特斯拉 Model 3 电动车 自动挡",
        span :"沪A****52 5.0分",
        price :"5520元/月均"
    },
    {
        src :"./img/changpic4.jpg",
        p :"保时捷 718 2.0T 自动挡",
        span :"沪D***13 5.0分",
        price :"17940元/月均"
    },
    {
        src:"./img/changpic5.jpg",
        p :"保时捷 Macan 2.0T 自动挡",
        span :"沪B***35 5.0分",
        price: "12810元/月均"
    },
    {
        src :"./img/changpic6.jpg",
        p :"奔驰 S级(进口) 3.0T 自动挡",
        span :"沪F***28 5.0分",
        price :"36930元/月均"
    },
    {
        src :"./img/changpic7.jpg",
        p :"蔚来 EC6 电动车 自动挡",
        span :"沪A****70 5.0分",
        price :"7320元/月均"
    },
    {
        src: "./img/changpic8.jpg",
        p :"奔驰 C级 C260L 1.5T 自动挡",
        span :"沪A***70 5.0分",
        price :"6090元/月均",
    },
    {
        src:"./img/foot1.jpg",
        p :"奥迪 RS5(进口) 2.9T 自动挡",
        span :"沪A***70 5.0分",
        price :"1116元/月均",
    },
    {
        src:"./img/foot2.jpg",
        p:"保时捷 718 2.0T 自动挡",
        span :"沪F***28 5.0分",
        price :"681元/月均",
    },
    {
        src:"./img/foot3.jpg",
        p:"奔驰 GLS 3.0T 自动挡",
        span:"沪A****70 5.0分",
        price :"1243元/月均",
    },
    {
        src:"./img/foot4.jpg",
        p:"宝马 Z4(进口) 2.0T 自动挡",
        span:"沪D***13 5.0分",
        price:"531元/月均",
    },
    {
        src:"./img/foot5.jpg",
        p:"奔驰 SLK200 1.8T 自动挡",
        span:"湘A***23 5.0分",
        price:"301元/月均",
    },
    {
        src:"./img/foot6.jpg",
        p :"小鹏汽车 P7 鹏翼版 0.0L 自动挡",
        span:"京A***12 5.0分",
        price :"480元/月均",
    },
    {
        src:"./img/foot7.jpg",
        p :"兰博基尼 huracan 5.2L 自动挡",
        span: "沪D***15 5.0分",
        price: "4931元/月均",
    },
    {
        src:"./img/foot8.jpg",
        p:"法拉利 F8 3.9T 自动挡",
        span:"京A***01 5.0分",
        price:"8500元/月均",
    }
];
let data1=[
    
        {
            src :"./img/changzu1.jpg",
            p :"特斯拉 MODEL 3 电动车 自动挡",
            span :"沪A****60 4.7分",
            price :"5190元/月均"
        },
        {
            src :"./img/changzu2.jpg",
            p :"特斯拉 Model Y 电动车 自动挡",
            span :"沪A****01 5.0分",
            price :"6180元/月均"
        },
        {
            src :"./img/changzu3.jpg",
            p :"奔驰 C级 1.5T 自动挡",
            span :"沪B***77 4.0分",
            price :"6870元/月均"
        },
        {
            src :"./img/changzu4.jpg",
            p :"奥迪 A4L 2.0T 自动挡",
            span :"沪D***71 5.0分",
            price :"4890元/月均"
        },
        {
            src:"./img/changzu5.jpg",
            p :"阿维塔 11 电动车 自动挡",
            span :"沪A****81 4.7分",
            price: "7950元/月均"
        },
        {
            src :"./img/changzu6.jpg",
            p :"蔚来 EC6 电动车 自动挡",
            span :"沪A****25 5.0分",
            price :"5730元/月均"
        },
        {
            src :"./img/changzu7.jpg",
            p :"蔚来 EC6 电动车 自动挡",
            span :"沪A****77 3.0分",
            price :"6090元/月均"
        },
        {
            src :"./img/changzu8.jpg",
            p :"宝马 3系 2.0T 自动挡",
            span :"沪E***99 5.0分",
            price :"5610元/月均"
        },
        {
            src: "./img/changzu9.jpg",
            p :"福特 野马 2.3T 自动挡",
            span :"沪E***27 4.8分",
            price :" 5700元/月均",
        },
        {
            src:"./img/changzu10.jpg",
            p :"特斯拉 Model Y 电动车 自动挡",
            span :"沪A****96 5.0分",
            price :"6180元/月均",
        },
        {
            src:"./img/changzu11.jpg",
            p:"理想 ONE 1.2T 自动挡",
            span :"沪A****15 5.0分",
            price :"8220元/月均",
        },
        {
            src:"./img/changzu12.jpg",
            p:"蔚来 ES6 电动车 自动挡",
            span:"沪A****37 5.0分",
            price :"7110元/月均",
        },
        {
            src:"./img/changzu13.jpg",
            p:"特斯拉 Model 3(进口) 电动车 自动挡",
            span:"沪A****81 5.0分",
            price:"4950元/月均",
        },
        {
            src:"./img/changzu14.jpg",
            p:"宝马 Z4(进口) 2.0T 自动挡",
            span:"沪F***80 5.0分",
            price:"14610元/月均",
        },
        {
            src:"./img/changzu15.jpg",
            p :"特斯拉 Model Y 电动车 自动挡",
            span:"沪A****88 5.0分",
            price :"7800元/月均",
        },
        {
            src:"./img/changzu16.jpg",
            p :"特斯拉 Model Y 电动车 自动挡",
            span: "沪A****01 5.0分",
            price: "7230元/月均",
        },
]

let foot1=document.querySelector(".foot1");
foot1.addEventListener("click",function(){
    let carlist=document.querySelectorAll(".carlist");
    foot2.classList.remove("active");
    foot1.classList.add("active");
    for(let i=0;i<16;i++){
        carlist[i].children[0].children[0].src=data1[i].src;
        carlist[i].children[0].children[1].innerHTML=data1[i].p;
        carlist[i].children[1].innerHTML=data1[i].span;
        carlist[i].children[2].innerHTML=data1[i].price;
    }
});

let foot2=document.querySelector(".foot2");
foot2.addEventListener("click",function(){
    let carlist=document.querySelectorAll(".carlist");
    foot1.classList.remove("active");
    foot2.classList.add("active");
    for(let i=0;i<16;i++){
        carlist[i].children[0].children[0].src=data2[i].src;
        carlist[i].children[0].children[1].innerHTML=data2[i].p;
        carlist[i].children[1].innerHTML=data2[i].span;
        carlist[i].children[2].innerHTML=data2[i].price;
    }
});
let footstar=document.querySelector(".footstar");
footstar.addEventListener("click",function(){
    let foot=document.querySelector(".active");
    if(foot.innerHTML==2){
    let carlist=document.querySelectorAll(".carlist");
    foot2.classList.remove("active");
    foot1.classList.add("active");
    for(let i=0;i<16;i++){
        carlist[i].children[0].children[0].src=data1[i].src;
        carlist[i].children[0].children[1].innerHTML=data1[i].p;
        carlist[i].children[1].innerHTML=data1[i].span;
        carlist[i].children[2].innerHTML=data1[i].price;
    }
    }
})
let footend=document.querySelector(".footend");
footend.addEventListener("click",function(){
    let foot=document.querySelector(".active");
    if(foot.innerHTML==1){
        let carlist=document.querySelectorAll(".carlist");
        foot1.classList.remove("active");
        foot2.classList.add("active");
        for(let i=0;i<16;i++){
            carlist[i].children[0].children[0].src=data2[i].src;
            carlist[i].children[0].children[1].innerHTML=data2[i].p;
            carlist[i].children[1].innerHTML=data2[i].span;
            carlist[i].children[2].innerHTML=data2[i].price;
        }
    }
})