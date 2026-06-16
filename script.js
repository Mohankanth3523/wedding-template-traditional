/* ======================================
   SMOOTH SCROLLING
====================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:'smooth',
                block:'start'
            });

        }

    });

});


/* ======================================
   SCROLL REVEAL ANIMATION
====================================== */

const revealElements = document.querySelectorAll(

`
.section-title,
.couple-card,
.event-card,
.timeline-card,
.venue-card,
.quote,
footer
`

);

function revealOnScroll(){

    const trigger =
    window.innerHeight * 0.85;

    revealElements.forEach(element=>{

        const top =
        element.getBoundingClientRect().top;

        if(top < trigger){

            element.classList.add(
                'show'
            );

        }

    });

}

window.addEventListener(
    'scroll',
    revealOnScroll
);

revealOnScroll();


/* ======================================
   FLOATING HEARTS ANIMATION
====================================== */

const hearts =
document.querySelectorAll(
'.floating-hearts span'
);

hearts.forEach((heart,index)=>{

    heart.style.animation =
    `floatHeart ${
        8 + index * 2
    }s linear infinite`;

});


/* ======================================
   PARALLAX HERO EFFECT
====================================== */

window.addEventListener('scroll',()=>{

    const hero =
    document.querySelector('.hero');

    let scroll =
    window.pageYOffset;

    hero.style.backgroundPositionY =
    scroll * 0.3 + 'px';

});


/* ======================================
   BUTTON HOVER GLOW
====================================== */

const buttons =
document.querySelectorAll('.btn');

buttons.forEach(btn=>{

    btn.addEventListener('mouseenter',()=>{

        btn.style.boxShadow =
        '0 0 30px rgba(200,164,93,.5)';

    });

    btn.addEventListener('mouseleave',()=>{

        btn.style.boxShadow =
        'none';

    });

});


/* ======================================
   HERO TITLE FLOAT
====================================== */

const heroTitle =
document.querySelector('.hero h1');

setInterval(()=>{

    heroTitle.animate(

        [

            {
                transform:
                'translateY(0px)'
            },

            {
                transform:
                'translateY(-8px)'
            },

            {
                transform:
                'translateY(0px)'
            }

        ],

        {

            duration:3000

        }

    );

},3000);


/* ======================================
   LOADING EFFECT
====================================== */

window.addEventListener('load',()=>{

    document.body.classList.add(
        'loaded'
    );

});


/* ======================================
   OPTIONAL SCROLL PROGRESS BAR
====================================== */

const progressBar =
document.createElement('div');

progressBar.classList.add(
'progress-bar'
);

document.body.appendChild(
progressBar
);

window.addEventListener('scroll',()=>{

    const totalHeight =

    document.documentElement.scrollHeight -

    document.documentElement.clientHeight;

    const progress =

    (window.pageYOffset /
    totalHeight) * 100;

    progressBar.style.width =
    progress + '%';

});
const weddingDate =
new Date(
"June 18, 2026 07:30:00"
).getTime();

function updateCountdown(){

    const now =
    new Date().getTime();

    const distance =
    weddingDate - now;

    const days =
    Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
    Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds =
    Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ======================================
   CONSOLE MESSAGE
====================================== */

console.log(

'❤️ Jagan & Lavanya Wedding Website Loaded ❤️'

);