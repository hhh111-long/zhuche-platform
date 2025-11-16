let data1=[
    {
        src:"./img/shang1.jpg",
        p:"欧拉 好猫 电动车",
        info:"沪A****31 | 自动挡 |电动 | 5分",
        price:"118/天",
    },
    {
        src:"./img/shang2.jpg",
        p:"阿维塔 11 电动车",
        info:"沪A****81 | 自动挡 |电动 | 5分",
        price:"189/天",
    },
    {
        src:"./img/shang3.jpg",
        p:"极狐 阿尔法S 电动车",
        info:"沪A****32 | 自动挡 |电动 | 5分",
        price:"200/天",
    },
    {
        src:"./img/foot2.jpg",
        p:"保时捷 718 2.0T",
        info:"沪F***13 | 自动挡 | 2.0T | 5分",
        price:"128/天",
    },
    {
        src:"./img/foot6.jpg",
        p:"小鹏 P7 电动车",
        info:"沪A***67 | 自动挡 | 电动车 | 5分",
        price:"208/天",
    },
    {
        src:"./img/shang4.jpg",
        p:"宝马 M4(进口)",
        info:"沪A***41 | 自动挡 | 3.0T | 5分",
        price:"201/天",
    },
    {
        src:"./img/foot4.jpg",
        p:"宝马 X3 2.0T",
        info:"沪A***44 | 自动挡 | 2.0T | 5分",
        price:"177/天",
    },
    {
        src:"./img/foot5.jpg",
        p:"奔驰 C级 1.6T",
        info:"沪A***66 | 自动挡 | 1.6T | 5分",
        price:"190/天",
    },
]
let data2=[
    {
        src:"./img/baoshi2.jpg",
        p:"保时捷 718 2.0T",
        info:"京F***92 | 自动挡 | 2.0T | 5分",
        price:"520/天",
    },
    {
        src:"./img/dazhong1.jpg",
        p:"大众 帕萨特 1.8T",
        info:"京B***37 | 自动挡 | 1.8T | 5分",
        price:"160/天",
    },
    {
        src:"./img/jing1.jpg",
        p:"奔驰 SLK200 1.8T",
        info:"京B***Y6 | 自动挡 | 1.8T | 5分",
        price:"200/天",
    },
    {
        src:"./img/foot2.jpg",
        p:"保时捷 718 2.0T",
        info:"京F***13 | 自动挡 | 2.0T | 5分",
        price:"128/天",
    },
]
let data3=[
    {
        src:"./img/zhu1.jpg",
        p:"福特 野马 2.3T",
        info:"湘B***W6 | 自动挡 | 2.3T | 5分",
        price:"520/天",
    },
    {
        src:"./img/zhu2.jpg",
        p:"宝马 4系 敞篷",
        info:"湘B***0E | 自动挡 | 2.0T | 5分",
        price:"500/天",
    },
    {
        src:"./img/jing1.jpg",
        p:"奔驰 SLK200 1.8T",
        info:"湘B***Y6 | 自动挡 | 1.8T | 5分",
        price:"190/天",
    },
    {
        src:"./img/foot2.jpg",
        p:"保时捷 718 2.0T",
        info:"湘B***13 | 自动挡 | 2.0T | 5分",
        price:"128/天",
    },
]
let caritem=document.querySelectorAll(".caritem");
console.log(caritem[0].children[0]);
for (let i=0;i<caritem.length;i++){
    caritem[i].children[0].src=data1[i].src;
    caritem[i].children[1].children[0].innerHTML=data1[i].p;
    caritem[i].children[1].children[1].innerHTML=data1[i].info;
    caritem[i].children[1].children[3].innerHTML=data1[i].price;
}
let city=document.querySelectorAll(".city span");


city[0].addEventListener("click",function(){
    hanshu(data1);
})
city[1].addEventListener("click",function(){
    hanshu(data2);
})
city[2].addEventListener("click",function(){
    hanshu(data3);
})

function hanshu(data){
    if(data.length<caritem.length){
        let i=data.length;
        for(;i<caritem.length;i++){
            caritem[i].style.opacity="0";
        }
    }
    document.querySelector(".rightcontent").style.height=`${data.length*200+250}px`;
    for(let i=0;i<data.length;i++){
        caritem[i].style.opacity="1";
        caritem[i].children[0].src=data[i].src;
        caritem[i].children[1].children[0].innerHTML=data[i].p;
        caritem[i].children[1].children[1].innerHTML=data[i].info;
        caritem[i].children[1].children[3].innerHTML=data[i].price;
    }
}
let hotbrand=document.querySelectorAll('.hotbrand');


hotbrand[0].addEventListener("click",function(){
    let reg=/宝马/;
    for (let i=0;i<caritem.length;i++){
        caritem[i].style.display="flex";
    }

    let car=document.querySelectorAll(".caritem");
    for(let i=0;i<car.length;i++){
        let str1=car[i].children[1].children[0].innerHTML;
        if(!reg.test(str1)){
            caritem[i].style.display="none";
        }
    }
})


hotbrand[1].addEventListener("click",function(){
    let reg=/保时捷/;
    for (let i=0;i<caritem.length;i++){
        caritem[i].style.display="flex";
    }

    let car=document.querySelectorAll(".caritem");
    for(let i=0;i<car.length;i++){
        let str1=car[i].children[1].children[0].innerHTML;
        if(!reg.test(str1)){
            caritem[i].style.display="none";
        }
    }
})

hotbrand[2].addEventListener("click",function(){
    let reg=/奔驰/;
    for (let i=0;i<caritem.length;i++){
        caritem[i].style.display="flex";
    }

    let car=document.querySelectorAll(".caritem");
    for(let i=0;i<car.length;i++){
        let str1=car[i].children[1].children[0].innerHTML;
        if(!reg.test(str1)){
            caritem[i].style.display="none";
        }
    }
})