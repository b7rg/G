/*==========================================
=          Loader
==========================================*/

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

loader.style.opacity="0";

loader.style.pointerEvents="none";

setTimeout(()=>{

loader.style.display="none";

},600);

});

/*==========================================
=         Mobile Menu
==========================================*/

const menu=document.querySelector(".menu");

const nav=document.querySelector("nav ul");

menu.addEventListener("click",()=>{

nav.classList.toggle("active");

});

/*==========================================
=      Close Menu On Click
==========================================*/

document.querySelectorAll("nav ul li a")

.forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("active");

});

});
/*==========================================
=       Navbar On Scroll
==========================================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.style.background="rgba(8,8,8,.92)";

header.style.backdropFilter="blur(20px)";

header.style.boxShadow="0 10px 35px rgba(0,0,0,.35)";

}

else{

header.style.background="rgba(0,0,0,.20)";

header.style.boxShadow="none";

}

});

/*==========================================
=         Back To Top
==========================================*/

const backBtn=document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backBtn.style.display="flex";

backBtn.style.alignItems="center";

backBtn.style.justifyContent="center";

}

else{

backBtn.style.display="none";

}

});

backBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/*==========================================
=      Smooth Scroll Links
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth",

block:"start"

});

}

});

});
/*==========================================
=      Fade In Animation
==========================================*/

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

document.querySelectorAll(

"section,.goal-card,.task-card,.protocol-card,.distribution-card,.bot-card,.radio-card,.mistake-card,.timeline-item,.info-box"

).forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

/*==========================================
=      Card Tilt Effect
==========================================*/

const cards=document.querySelectorAll(

".goal-card,.task-card,.protocol-card,.distribution-card,.bot-card"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y/rect.height)-0.5)*-10;

const rotateY=((x/rect.width)-0.5)*10;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

});

});

/*==========================================
=      Hero Parallax
==========================================*/

const hero=document.querySelector(".hero-bg");

window.addEventListener("scroll",()=>{

let value=window.scrollY;

hero.style.transform=`translateY(${value*0.25}px) scale(1.1)`;

});

/*==========================================
=      Console Message
==========================================*/

console.log(

"%cقطاع الميكانيك",

"color:#c79a49;font-size:26px;font-weight:bold;"

);

console.log(

"%cتم تطوير الموقع بنجاح",

"color:#ffffff;font-size:14px;"

);