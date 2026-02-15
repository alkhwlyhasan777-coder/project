
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const overlay = document.getElementById("menuOverlay"); 

menuToggle.addEventListener("click", () => {
    mobileNav.classList.add("active");
    menuToggle.style.display = 'none';
    overlay.classList.add("active"); 
});
let icon = document.querySelector('.icon-section')
icon.addEventListener("click", ()=> {
    mobileNav.classList.toggle("active");
    menuToggle.style.display = 'block';    
})
// // setInterval(function () {
// //     let serv = document.querySelector(".content-serv")
// //     let condtion = true
// //     if (condtion) {
// //         serv.scroll(10  , 10)
// //     } else {
// //         serv.scroll(10  , 10)
        
// //     }
// // }, 100);
// let services = document.querySelectorAll(".services .conent-serv")
// console.log(services)
const elements = document.querySelectorAll('.home-text, .content-serv');
///////////////////////////////////////////////////////////////////////////
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 200); // تأخير بين كل عنصر
        }
    });
}, {
    threshold: 0.2
});
elements.forEach(el => observer.observe(el));
//////////////////////////////////////////////////////////
const services = document.querySelectorAll('.serv');

const observery = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 200); // تأخير تدريجي
        }
    });
}, {
    threshold: 0.2
});

services.forEach(service => observery.observe(service));

//////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////////////
document.querySelectorAll("img").forEach(img => {
    img.setAttribute("draggable", "false");
});
////////////////////////////////////////////////////////////////
/////// /////////////////////////form///////////////////////////////
let submit = document.querySelector(".btn-submit") // button submit
let success = document.querySelector('.success')
let body =document.querySelector('body')
function check() {
    
    let name = document.querySelector(".name");
    let phone = document.querySelector(".phone")
    let addres = document.querySelector(".addre")
    let servic = document.querySelector("#services")
    let leav = document.querySelector(".leav")
    let arriv = document.querySelector(".arriv")
    if (name.value === '' || phone === '' || addres === '' || servic === '' || leav === '' || arriv === '') {
        alert("Please fill all fields");
        return;
    } else {
        
        let data = {
            name:name.value,
            phone: phone.value,
            address:addres.value,
            service:servic.value,
        }
        localStorage.setItem("saveData", JSON.stringify(data))
        success.style.display = 'block'
        body.style.opacity = '.9'
    }
    let confirm = document.querySelector('.confirmss')
    confirm.addEventListener('click', () => {
        success.style.display = 'none'
        body.style.opacity = '1'
        name.value = ''; phone.value = ''; addres.value = ''; servic.value = '';
    });
}

/////// /////////////////////////form///////////////////////////////
let mainDropdown = document.querySelector(".main-dropdown")
mainDropdown.addEventListener("click", () => {
    let dropdown = document.querySelector(".dropdown")
    dropdown.style.display = 'block'
    window.scrollTo(0);
})
/////////////////////////////////////

        
    const track = document.querySelector(".services-track");
    track.innerHTML += track.innerHTML;
    
    const cards = document.querySelectorAll(".services-track .service");
    
    let speed = 1;        // سرعة الحركة
    let position = 0;
    let pauseTime = 1000; // مدة الوقفة
    let isPaused = false;
    function animate() {
    // حساب عرض الكارت الحقيقي + الجاب
    const gap = 20; // نفس قيمة gap في CSS
    const cardWidth = cards[0].offsetWidth + ( gap);
    
    const totalWidth = track.scrollWidth / 2;
    
    
        if (!isPaused) {
            position -= speed;
            track.style.transform = `translateX(${position}px)`;
        }
    
        // الوقوف عند كل كارت بالظبط
        if (Math.abs(position) % cardWidth < speed && !isPaused) {
            isPaused = true;
    
            setTimeout(() => {
                isPaused = false;
            }, pauseTime);
        }
    
        // إعادة التعيين بدون أي فجوة
        if (Math.abs(position) >= totalWidth) {
            position = 0;
        }
    
        requestAnimationFrame(animate);
    }
    
    animate();