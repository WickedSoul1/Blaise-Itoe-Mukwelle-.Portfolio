/*====================================================
    BLAISE ITOE MUKWELLE PORTFOLIO
    main.js
====================================================*/


// ======================================
// MOBILE MENU
// ======================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if(hamburger){

hamburger.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

if(navLinks){

navLinks.classList.remove("active");

}

});

});


// ======================================
// CURRENT YEAR
// ======================================

const year = document.getElementById("year");

if(year){

year.textContent = new Date().getFullYear();

}



// ======================================
// BACK TO TOP BUTTON
// ======================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}



// ======================================
// NAVBAR SHADOW
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}else{

header.style.boxShadow="0 5px 25px rgba(0,0,0,.05)";

}

});




// ======================================
// DARK MODE
// ======================================

const darkBtn = document.getElementById("darkModeBtn");

const body = document.body;


// Load saved mode

if(localStorage.getItem("theme")==="dark"){

body.classList.add("dark");

if(darkBtn){

darkBtn.innerHTML='<i class="fas fa-sun"></i>';

}

}


if(darkBtn){

darkBtn.addEventListener("click",()=>{

body.classList.toggle("dark");


if(body.classList.contains("dark")){

localStorage.setItem("theme","dark");

darkBtn.innerHTML='<i class="fas fa-sun"></i>';

}else{

localStorage.setItem("theme","light");

darkBtn.innerHTML='<i class="fas fa-moon"></i>';

}

});

}



// ======================================
// HERO TYPING EFFECT
// ======================================

const typing = document.getElementById("typing");


if(typing){

const words=[

"Cybersecurity Student",

"Frontend Developer",

"Future Ethical Hacker",

"Tech Enthusiast"

];

let wordIndex=0;

let charIndex=0;

let deleting=false;


function type(){


const currentWord=words[wordIndex];


if(!deleting){

typing.textContent=currentWord.substring(0,charIndex++);

}else{

typing.textContent=currentWord.substring(0,charIndex--);

}


let speed=120;


if(!deleting && charIndex===currentWord.length+1){

deleting=true;

speed=1700;

}


if(deleting && charIndex===0){

deleting=false;

wordIndex=(wordIndex+1)%words.length;

speed=400;

}


setTimeout(type,speed);

}


type();

}




// ======================================
// SCROLL REVEAL
// ======================================

const reveals=document.querySelectorAll(

".stat-card,.info-card,.project-card,.hobby-card,.feature,.planner,.contact-section"

);


function revealElements(){

reveals.forEach(item=>{

const windowHeight=window.innerHeight;

const top=item.getBoundingClientRect().top;

const visible=120;


if(top<windowHeight-visible){

item.style.opacity="1";

item.style.transform="translateY(0)";

}

});

}


reveals.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(50px)";

item.style.transition="all .8s ease";

});


window.addEventListener("scroll",revealElements);

revealElements();



// ======================================
// ACTIVE NAV LINK
// ======================================

const currentPage=window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link=>{

const href=link.getAttribute("href");

if(href===currentPage){

link.classList.add("active");

}

});




// ======================================
// IMAGE HOVER EFFECT
// ======================================

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.03)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});




// ======================================
// PRELOADER PLACEHOLDER
// (Future Enhancement)
// ======================================

window.addEventListener("load",()=>{

console.log("Portfolio Loaded Successfully.");

})


// ======================================
// PROFILE IMAGE UPLOAD + PREVIEW
// ======================================

const profileUpload = document.getElementById("profileUpload");
const profileImg = document.getElementById("profileImg");

// Load saved profile from localStorage
if(profileImg && localStorage.getItem("bim_profile_img")){
    profileImg.src = localStorage.getItem("bim_profile_img");
}

if(profileUpload && profileImg){
    profileUpload.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if(!file) return;
        if(!file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = function(evt){
            const dataUrl = evt.target.result;
            profileImg.src = dataUrl;
            try{
                localStorage.setItem("bim_profile_img", dataUrl);
            }catch(err){
                console.warn("Could not save image to localStorage:", err);
            }
        };
        reader.readAsDataURL(file);
    });
}

// About page upload handling (separate key so it can be independent)
const aboutProfileUpload = document.getElementById("aboutProfileUpload");
const aboutProfileImg = document.getElementById("aboutProfileImg");

// Load saved about-profile; fall back to main profile if available
if(aboutProfileImg){
    if(localStorage.getItem("bim_about_profile_img")){
        aboutProfileImg.src = localStorage.getItem("bim_about_profile_img");
    } else if(localStorage.getItem("bim_profile_img")){
        aboutProfileImg.src = localStorage.getItem("bim_profile_img");
    }
}

if(aboutProfileUpload && aboutProfileImg){
    aboutProfileUpload.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if(!file) return;
        if(!file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = function(evt){
            const dataUrl = evt.target.result;
            aboutProfileImg.src = dataUrl;
            try{
                localStorage.setItem("bim_about_profile_img", dataUrl);
            }catch(err){
                console.warn("Could not save about image to localStorage:", err);
            }
        };
        reader.readAsDataURL(file);
    });
}

// Projects images upload handling
['1','2','3'].forEach(i =>{
    const input = document.getElementById(`projectUpload${i}`);
    const img = document.getElementById(`projectImg${i}`);
    const key = `bim_project_img_${i}`;
    if(img && localStorage.getItem(key)){
        img.src = localStorage.getItem(key);
    }
    if(input && img){
        input.addEventListener('change', e=>{
            const file = e.target.files[0];
            if(!file || !file.type.startsWith('image/')) return;
            const reader = new FileReader();
            reader.onload = (evt)=>{
                const dataUrl = evt.target.result;
                img.src = dataUrl;
                try{ localStorage.setItem(key, dataUrl) }catch(err){ console.warn('Could not save project image', err) }
            };
            reader.readAsDataURL(file);
        });
    }
    // add button to revert to bundled image for project1
    if(i==='1'){
        const useBtn = document.getElementById('useDefault1');
        if(useBtn && img){
            useBtn.addEventListener('click', ()=>{
                const defaultPath = 'images/project1.jpg';
                img.src = defaultPath;
                try{ localStorage.setItem(key, defaultPath) }catch(err){ console.warn('Could not save project image', err) }
            });
        }
    }
});


// Hide upload controls if a user-uploaded image exists
document.querySelectorAll('.profile-wrapper').forEach(wrapper =>{
    const uploadInput = wrapper.querySelector('input[type=file]');
    // determine which storage keys to check
    let key = null;
    if(uploadInput){
        if(uploadInput.id === 'profileUpload') key = 'bim_profile_img';
        if(uploadInput.id === 'aboutProfileUpload') key = 'bim_about_profile_img';
    }
    const hasMain = !!localStorage.getItem('bim_profile_img');
    const hasAbout = !!localStorage.getItem('bim_about_profile_img');
    const shouldHide = (key === 'bim_profile_img' && hasMain) || (key === 'bim_about_profile_img' && hasAbout) || (key === 'bim_about_profile_img' && !hasAbout && hasMain);
    if(shouldHide){
        wrapper.classList.add('controls-hidden');
    }
});