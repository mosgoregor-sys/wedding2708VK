/*======================================================
    KIRILL ❤️ VIKA
    WEDDING SCRIPT
    PART 1
======================================================*/

"use strict";

/*======================================================
    DOM
======================================================*/

const loader = document.getElementById("loader");

const revealItems = document.querySelectorAll(".reveal");

const countdown = {

    days: document.getElementById("days"),

    hours: document.getElementById("hours"),

    minutes: document.getElementById("minutes"),

    seconds: document.getElementById("seconds")

};

/*======================================================
    LOADER
======================================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        loader.style.transition = "1s";

        setTimeout(() => {

            loader.remove();

        },1000);

    },2500);

});

/*======================================================
    SMOOTH SCROLL
======================================================*/

document
.querySelectorAll('a[href^="#"]')
.forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const id=this.getAttribute("href");

        if(!id || id.length<2) return;

        const target=document.querySelector(id);

        if(!target) return;

        window.scrollTo({

            top:target.offsetTop-80,

            behavior:"smooth"

        });

    });

});

/*======================================================
    REVEAL ANIMATION
======================================================*/

function revealOnScroll(){

    const trigger=window.innerHeight*0.85;

    revealItems.forEach(item=>{

        const top=item.getBoundingClientRect().top;

        if(top<trigger){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

/*======================================================
    COUNTDOWN
======================================================*/

const weddingDate=new Date(

    "2026-08-27T15:30:00"

);

function updateCountdown(){

    const now=new Date();

    const diff=weddingDate-now;

    if(diff<=0){

        countdown.days.textContent="00";

        countdown.hours.textContent="00";

        countdown.minutes.textContent="00";

        countdown.seconds.textContent="00";

        return;

    }

    const days=Math.floor(diff/(1000*60*60*24));

    const hours=Math.floor(

        diff%(1000*60*60*24)

        /(1000*60*60)

    );

    const minutes=Math.floor(

        diff%(1000*60*60)

        /(1000*60)

    );

    const seconds=Math.floor(

        diff%(1000*60)

        /1000

    );

    countdown.days.textContent=

    String(days).padStart(2,"0");

    countdown.hours.textContent=

    String(hours).padStart(2,"0");

    countdown.minutes.textContent=

    String(minutes).padStart(2,"0");

    countdown.seconds.textContent=

    String(seconds).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);

/*======================================================
    HEADER BLUR
======================================================*/

const nav=document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        nav.style.background="rgba(25,25,25,.55)";

        nav.style.backdropFilter="blur(18px)";

    }

    else{

        nav.style.background="rgba(255,255,255,.15)";

    }

});

/*======================================================
    SCROLL TO TOP ON REFRESH
======================================================*/

window.onbeforeunload=()=>{

    window.scrollTo(0,0);

};

/*======================================================
    HERO PARALLAX
======================================================*/

const hero=document.getElementById("hero");

window.addEventListener("scroll",()=>{

    let y=window.scrollY;

    hero.style.backgroundPosition=

    `center ${y*0.35}px`;

});

/*======================================================
    RANDOM VHS LABEL BLINK
======================================================*/

const rec=document.querySelector(".vhs-label");

setInterval(()=>{

    rec.style.opacity=Math.random();

},350);

/*======================================================
    INITIALIZE
======================================================*/

console.log(

"%c❤️ Wedding Invitation Loaded ❤️",

"color:pink;font-size:18px;font-weight:bold;"

);

console.log(

"Кирилл & Виктория | 27.08.2026"

);
/*======================================================
    PART 2
    MUSIC PLAYER + PHOTO GALLERY
======================================================*/


"use strict";


/*======================================================
    MUSIC PLAYER
======================================================*/


const musicButton = document.getElementById("musicButton");

const weddingMusic = document.getElementById("music");


let musicPlaying = false;


function updateMusicButton(){

    if(!musicButton) return;

    if(musicPlaying){

        musicButton.innerHTML="⏸ ПАУЗА";

        musicButton.classList.add("playing");

    }
    else{

        musicButton.innerHTML="🎵 МУЗЫКА";

        musicButton.classList.remove("playing");

    }

}


function startMusic(){

    if(!weddingMusic || musicPlaying) return;

    weddingMusic.volume=0.7;

    weddingMusic.play()
    .then(()=>{

        musicPlaying=true;

        updateMusicButton();

    })
    .catch(()=>{

        /*
            Браузер заблокировал автозапуск —
            ждём первый жест гостя.
        */

    });

}


function stopMusic(){

    if(!weddingMusic) return;

    weddingMusic.pause();

    musicPlaying=false;

    updateMusicButton();

}


/*
    1. Пробуем автозапуск сразу при открытии.
    2. Если браузер запретил (Chrome/Safari/iOS
       блокируют звук до первого действия гостя) —
       запускаем по первому касанию, клику,
       скроллу или клавише.
*/


startMusic();


["pointerdown","touchstart","keydown","scroll"]
.forEach(eventName=>{

    window.addEventListener(

        eventName,

        function firstGesture(){

            if(!musicPlaying){

                startMusic();

            }

        },

        {once:true,passive:true}

    );

});


if(musicButton && weddingMusic){


    musicButton.addEventListener("click",(e)=>{


        e.stopPropagation();


        if(!musicPlaying){

            startMusic();

        }

        else{

            stopMusic();

        }


    });


}



/*======================================================
    SAVE MUSIC STATE
======================================================*/


window.addEventListener("beforeunload",()=>{


    localStorage.setItem(

        "musicState",

        musicPlaying

    );


});



/*======================================================
    MUSIC ANIMATION
======================================================*/


const musicIcon=document.querySelector("#musicButton");


if(musicIcon){


setInterval(()=>{


    if(musicPlaying){


        musicIcon.style.transform=

        `scale(${1+Math.random()*0.15})`;


    }


},500);


}



/*======================================================
    PHOTO GALLERY
======================================================*/


const galleryTrack=

document.querySelector(".slider-track");


const photos=

document.querySelectorAll(".photo");


const nextButton=

document.querySelector(".slider-btn.next");


const prevButton=

document.querySelector(".slider-btn.prev");



let currentPhoto=0;



function moveGallery(index){


    if(!galleryTrack || photos.length===0)

    return;



    currentPhoto=index;



    if(currentPhoto>=photos.length){

        currentPhoto=0;

    }


    if(currentPhoto<0){

        currentPhoto=photos.length-1;

    }



    /*
        Центрируем выбранное фото внутри трека.
        offsetLeft фото и трека считаем
        от общего родителя (.gallery-slider).
    */


    const photo=photos[currentPhoto];


    const position=

    photo.offsetLeft

    -galleryTrack.offsetLeft

    -(galleryTrack.clientWidth-photo.clientWidth)/2;



    galleryTrack.scrollTo({


        left:position,


        behavior:"smooth"


    });


}



/*======================================================
    NEXT BUTTON
======================================================*/


if(nextButton){


nextButton.addEventListener("click",()=>{


    moveGallery(currentPhoto+1);


});


}



/*======================================================
    PREVIOUS BUTTON
======================================================*/


if(prevButton){


prevButton.addEventListener("click",()=>{


    moveGallery(currentPhoto-1);


});


}



/*======================================================
    AUTO SLIDER
======================================================*/


let autoGallery=setInterval(()=>{


    moveGallery(currentPhoto+1);


},5000);




if(galleryTrack){


galleryTrack.addEventListener(

"mouseenter",

()=>{


clearInterval(autoGallery);


});


galleryTrack.addEventListener(

"mouseleave",

()=>{


autoGallery=setInterval(()=>{


moveGallery(currentPhoto+1);


},5000);


});


}



/*======================================================
    TOUCH SWIPE MOBILE
    Листание пальцем делает нативный скролл трека
    (overflow-x:auto). Здесь только:
    - останавливаем автопрокрутку, пока гость листает
    - после скролла синхронизируем currentPhoto
======================================================*/


if(galleryTrack){


galleryTrack.addEventListener(

"touchstart",

()=>{


clearInterval(autoGallery);


},{passive:true});


galleryTrack.addEventListener(

"touchend",

()=>{


autoGallery=setInterval(()=>{

moveGallery(currentPhoto+1);

},5000);


},{passive:true});


/*
    после любого скролла определяем ближайшее фото
*/


let scrollSyncTimer=null;


galleryTrack.addEventListener(

"scroll",

()=>{


clearTimeout(scrollSyncTimer);


scrollSyncTimer=setTimeout(()=>{


let nearest=0;

let nearestDistance=Infinity;


photos.forEach((photo,index)=>{


const distance=Math.abs(

photo.offsetLeft
-galleryTrack.offsetLeft
-(galleryTrack.clientWidth-photo.clientWidth)/2
-galleryTrack.scrollLeft

);


if(distance<nearestDistance){

nearestDistance=distance;

nearest=index;

}


});


currentPhoto=nearest;


},150);


},{passive:true});


}



/*======================================================
    PHOTO HOVER SOUND EFFECT
======================================================*/


photos.forEach(photo=>{


photo.addEventListener(

"mouseenter",

()=>{


photo.style.zIndex="20";


});


photo.addEventListener(

"mouseleave",

()=>{


photo.style.zIndex="";


});


});



/*======================================================
    POLAROID RANDOM ROTATION
======================================================*/


photos.forEach(photo=>{


const rotate=

Math.floor(

Math.random()*8

)-4;



photo.style.setProperty(

"--rotate",

`${rotate}deg`

);


});
/*======================================================
    PART 3
    ROSES + SPARKLES + VHS GLITCH
======================================================*/


"use strict";


/*======================================================
    FALLING WHITE ROSES
======================================================*/


const rosesContainer = document.getElementById(
    "roses-container"
);



function createRose(){


    if(!rosesContainer) return;



    const rose=document.createElement("div");


    rose.classList.add("rose");


    rose.textContent="🤍";



    /*
        случайный размер
    */


    const sizes=[

        "small",

        "medium",

        "large"

    ];


    rose.classList.add(

        sizes[
            Math.floor(
                Math.random()*sizes.length
            )
        ]

    );



    /*
        позиция
    */


    rose.style.left=

    Math.random()*100+"vw";



    /*
        скорость
    */


    rose.style.animationDuration=

    (8+Math.random()*10)+"s";



    /*
        задержка
    */


    rose.style.animationDelay=

    Math.random()*5+"s";



    /*
        вращение
    */


    rose.style.transform=

    `rotate(${Math.random()*360}deg)`;



    rosesContainer.appendChild(rose);



    setTimeout(()=>{


        rose.remove();


    },18000);


}



setInterval(()=>{


    createRose();


},900);





/*======================================================
    SPARKLES
======================================================*/


const sparkContainer=document.getElementById(
    "sparkles"
);



function createSpark(){


    if(!sparkContainer) return;



    const spark=document.createElement("div");


    spark.classList.add("spark");



    const types=[

        "",

        "gold",

        "pink"

    ];



    spark.classList.add(

        types[
            Math.floor(
                Math.random()*types.length
            )
        ]

    );



    spark.style.left=

    Math.random()*100+"vw";



    spark.style.top=

    Math.random()*100+"vh";



    spark.style.animationDuration=

    (2+Math.random()*3)+"s";



    sparkContainer.appendChild(spark);



    setTimeout(()=>{


        spark.remove();


    },5000);


}



setInterval(()=>{


    createSpark();


},250);




/*======================================================
    FLOATING HEARTS
======================================================*/


function createHeart(){


    const heart=document.createElement("div");


    heart.classList.add(
        "floating-heart"
    );


    heart.innerHTML="❤";



    heart.style.left=

    Math.random()*100+"vw";



    heart.style.bottom="-50px";



    heart.style.animationDuration=

    (7+Math.random()*8)+"s";



    document.body.appendChild(heart);



    setTimeout(()=>{


        heart.remove();


    },12000);


}



setInterval(()=>{


    createHeart();


},2500);





/*======================================================
    RANDOM VHS GLITCH
======================================================*/


const glitchElements=

document.querySelectorAll(
    ".glitch"
);



function randomGlitch(){



    glitchElements.forEach(element=>{


        if(Math.random()>0.75){


            element.classList.add(
                "active-glitch"
            );



            setTimeout(()=>{


                element.classList.remove(
                    "active-glitch"
                );


            },300);


        }



    });


}



setInterval(

randomGlitch,

2500

);





/*======================================================
    RGB SCREEN SHIFT
======================================================*/


function screenRGB(){



    document.body.classList.add(
        "rgb-error"
    );



    setTimeout(()=>{


        document.body.classList.remove(
            "rgb-error"
        );


    },120);



}



setInterval(()=>{


    if(Math.random()>0.6){


        screenRGB();


    }


},4000);





/*======================================================
    VHS TRACKING BAR
======================================================*/


function createTrackingLine(){


    const line=document.createElement(
        "div"
    );


    line.classList.add(
        "vhs-tracking"
    );



    line.style.top=

    Math.random()*100+"vh";



    document.body.appendChild(line);



    setTimeout(()=>{


        line.remove();


    },3000);



}



setInterval(()=>{


    if(Math.random()>0.5){


        createTrackingLine();


    }


},5000);





/*======================================================
    OLD TV FLASH
======================================================*/


function tvFlash(){



    if(Math.random()>0.7){


        document.body.classList.add(
            "tv-flash"
        );



        setTimeout(()=>{


            document.body.classList.remove(
                "tv-flash"
            );


        },200);


    }


}



setInterval(

tvFlash,

3500

);





/*======================================================
    CASSETTE RANDOM EFFECT
======================================================*/


const cassetteElements=

document.querySelectorAll(
    ".cassette"
);



cassetteElements.forEach(item=>{


    item.addEventListener(
        "mouseenter",
        ()=>{


            item.style.transform=

            "rotate(-3deg) scale(1.05)";


        }
    );



    item.addEventListener(
        "mouseleave",
        ()=>{


            item.style.transform="";


        }
    );


});





/*======================================================
    DEBUG
======================================================*/


console.log(

"%c📼 VHS MODE ENABLED",

"color:#ff66aa;font-size:16px;font-weight:bold"

);
/*======================================================
    PART 4
    YANDEX MAP
======================================================*/


"use strict";


/*======================================================
    WEDDING LOCATION
======================================================*/


const weddingLocation = {

    /*
        Точные координаты «Золотой подковы»
        (шоссе Ленточный Бор, 31) — по данным OSM.
    */

    lat: 53.27666,

    lon: 83.72504,

    title:
    "Золотая подкова",

    address:
    "г. Барнаул, шоссе Ленточный Бор, 31"

};



/*
    Координаты примерные.
    После установки карты замените на точные координаты
    организации в Яндекс Картах.
*/



/*======================================================
    INIT MAP
======================================================*/


function initWeddingMap(){



    if(!document.getElementById("map")){

        return;

    }



    ymaps.ready(()=>{



        const map = new ymaps.Map(
            "map",
            {


                center:[

                    weddingLocation.lat,

                    weddingLocation.lon

                ],


                zoom:15,


                controls:[

                    "zoomControl",

                    "fullscreenControl"

                ]

            }

        );





        /*
            Метка свадьбы
        */


        const placemark =
        new ymaps.Placemark(


            [

                weddingLocation.lat,

                weddingLocation.lon

            ],


            {


                balloonContent:


                `
                <div class="map-popup">

                <h3>
                💍 Кирилл & Вика
                </h3>

                <p>
                Наша свадьба
                </p>

                <strong>
                ${weddingLocation.title}
                </strong>

                <p>
                ${weddingLocation.address}
                </p>

                </div>
                `


            },


            {


                preset:
                "islands#redHeartIcon"


            }


        );





        map.geoObjects.add(
            placemark
        );



        /*
            На телефоне открытый балун
            закрывает всю карту —
            показываем его только на широких экранах.
        */


        if(window.innerWidth>768){

            placemark.balloon.open();

        }



        window.weddingMap = map;



    });



}



/*======================================================
    START MAP
======================================================*/


window.addEventListener(

"load",

()=>{


    if(typeof ymaps !== "undefined"){


        initWeddingMap();


    }


});





/*======================================================
    ROUTE BUTTON
======================================================*/


const routeButton =

document.getElementById(
    "routeButton"
);



if(routeButton){



routeButton.addEventListener(

"click",

(e)=>{


    e.preventDefault();



    /*
        Яндекс.Навигатор
        маршрут от текущей позиции
    */


    const url =


    `https://yandex.ru/maps/?rtext=~${

    weddingLocation.lat

    },${

    weddingLocation.lon

    }&rtt=auto`;



    window.open(

        url,

        "_blank"

    );


});


}





/*======================================================
    GEOLOCATION ROUTE
======================================================*/


function buildPersonalRoute(){



    if(!navigator.geolocation){


        alert(

        "Ваш браузер не поддерживает геолокацию"

        );


        return;


    }




    navigator.geolocation.getCurrentPosition(


        position=>{


            const start =

            position.coords.latitude

            +","+

            position.coords.longitude;




            const url =


            `https://yandex.ru/maps/?rtext=${

            start

            }~${

            weddingLocation.lat

            },${

            weddingLocation.lon

            }&rtt=auto`;




            window.open(

                url,

                "_blank"

            );


        },


        ()=>{


            alert(

            "Разрешите доступ к геолокации"

            );


        }


    );


}

/*======================================================
    POPUP ANIMATION
======================================================*/


document.addEventListener(

"click",

(e)=>{


if(

e.target.closest(".map-popup")

){


    e.target.closest(".map-popup")

    .classList.add(
        "active"
    );
}

});

console.log(

"%c📍 Yandex Map Loaded",

"color:#ff6699;font-size:16px"

);
/*======================================================
    PART 5
    RSVP FORM + EMAILJS
======================================================*/


"use strict";



/*======================================================
    WEB3FORMS SETTINGS
    Заявки уходят на почту, привязанную к ключу
    (vika.zatulveter@mail.ru), дубль — на ccemail.
======================================================*/


const WEB3FORMS_ACCESS_KEY =
"b503c8b9-7fc2-4026-86ad-7dfb60fbbf8a";


const WEB3FORMS_CC_EMAIL =
"mos.smolin94@mail.ru";





/*======================================================
    RSVP FORM
======================================================*/


const rsvpForm = document.getElementById(
    "rsvpForm"
);



const successMessage =
document.getElementById(
    "successMessage"
);




if(rsvpForm){



rsvpForm.addEventListener(

"submit",

async function(e){



e.preventDefault();



const button =
rsvpForm.querySelector("button");



button.disabled=true;


button.innerHTML=
"Отправляем... 💌";





/*
    Собираем напитки
*/


const drinks = [

];



document
.querySelectorAll(
    'input[name="drinks"]:checked'
)
.forEach(item=>{


    drinks.push(
        item.value
    );


});





const formData={



guest_name:

document.getElementById(
"guestName"
).value,



attendance:

document.getElementById(
"attendance"
).value,



transfer:

document.getElementById(
"transfer"
).value,



drinks:

drinks.join(", "),

    


allergy:

document.getElementById(
"allergy"
).value,


wedding_date:

"27.08.2026",


location:

"Золотая подкова, Барнаул"

};





try{



const response = await fetch(

"https://api.web3forms.com/submit",

{

    method:"POST",

    headers:{

        "Content-Type":"application/json",

        "Accept":"application/json"

    },

    body:JSON.stringify({

        access_key: WEB3FORMS_ACCESS_KEY,

        ccemail: WEB3FORMS_CC_EMAIL,

        subject:
        "💍 Новая анкета гостя — свадьба Кирилла и Вики",

        from_name:
        "Свадебный сайт",

        "Имя гостя": formData.guest_name,

        "Присутствие": formData.attendance,

        "Трансфер": formData.transfer,

        "Напитки": formData.drinks || "—",

        "Аллергии": formData.allergy || "—",

        "Дата свадьбы": formData.wedding_date,

        "Место": formData.location

    })

}

);



const result = await response.json();



if(!result.success){

    throw new Error(

        result.message ||
        "Web3Forms: отправка не удалась"

    );

}





/*
    Успешная отправка
*/


successMessage.style.display=
"block";



successMessage.innerHTML=


`
❤️ Спасибо, ${formData.guest_name}! 

<br><br>

Мы записали ваш ответ.

<br>

Будем ждать встречи 
27 августа 2026 года 💍

`;



rsvpForm.reset();



button.innerHTML=
"Отправлено ❤️";



/*
    красивый скролл
*/


successMessage.scrollIntoView({

behavior:"smooth",

block:"center"

});





}

catch(error){



console.error(

"EmailJS Error:",

error

);



const details=

(error && (error.text || error.message))

? "\n\nТехнические детали: "+(error.text || error.message)

: "";



alert(

"Не получилось отправить анкету. Попробуйте еще раз."

+details

);



button.disabled=false;


button.innerHTML=
"❤️ Отправить ответ ❤️";



}



}


);



}





/*======================================================
    PREVENT EMPTY DRINKS
======================================================*/


const drinkInputs=document.querySelectorAll(
'input[name="drinks"]'
);



drinkInputs.forEach(input=>{


input.addEventListener(

"change",

()=>{


const checked=

document.querySelectorAll(
'input[name="drinks"]:checked'
).length;



if(checked>0){


drinkInputs.forEach(item=>{


item.parentElement.style.opacity="1";


});


}


}


);


});





console.log(

"%c💌 RSVP SYSTEM READY",

"color:#ff66aa;font-size:16px"

);
/*======================================================
    PART 6
    FINAL BUILD
    MOBILE + OPTIMIZATION + EFFECTS
======================================================*/


"use strict";



/*======================================================
    MOBILE MENU
======================================================*/


const menuButton = document.querySelector(
    ".menu-toggle"
);


const mobileMenu = document.querySelector(
    ".mobile-menu"
);



if(menuButton && mobileMenu){



menuButton.addEventListener(

"click",

()=>{


mobileMenu.classList.toggle(
    "active"
);



menuButton.classList.toggle(
    "open"
);



}

);



document
.querySelectorAll(
".mobile-menu a"
)
.forEach(link=>{


link.addEventListener(

"click",

()=>{


mobileMenu.classList.remove(
    "active"
);


});


});



}





/*======================================================
    BUTTON RIPPLE EFFECT
======================================================*/


const buttons =
document.querySelectorAll(
"button,.glow-button"
);



buttons.forEach(button=>{


button.addEventListener(

"click",

function(e){



const ripple=document.createElement(
"span"
);



const rect=
this.getBoundingClientRect();



ripple.style.left=
(e.clientX-rect.left)+"px";



ripple.style.top=
(e.clientY-rect.top)+"px";



ripple.className=
"ripple";



this.appendChild(
ripple
);



setTimeout(()=>{


ripple.remove();


},700);



}

);


});





/*======================================================
    CURSOR HEART TRAIL
======================================================*/


let lastHeart=0;



document.addEventListener(

"mousemove",

(e)=>{


const now=Date.now();



if(now-lastHeart<120)

return;



lastHeart=now;



const heart=document.createElement(
"span"
);



heart.innerHTML="❤";



heart.className=
"cursor-heart";



heart.style.left=
e.clientX+"px";



heart.style.top=
e.clientY+"px";



document.body.appendChild(
heart
);



setTimeout(()=>{


heart.remove();


},1200);



}

);





/*======================================================
    RANDOM ROMANTIC QUOTES
======================================================*/


const romanticTexts=[


"Наш день начинается ❤️",

"Кирилл + Вика = навсегда 💍",

"27.08.2026 — день нашей истории",

"Любовь в стиле 90-х 📼",

"Тили-тили тесто ❤️"


];



const quoteElement=
document.querySelector(
".random-quote"
);



function changeQuote(){


if(!quoteElement)
return;



quoteElement.textContent=

romanticTexts[

Math.floor(

Math.random()*romanticTexts.length

)

];


}



if(quoteElement){


changeQuote();



setInterval(

changeQuote,

5000

);


}





/*======================================================
    LAZY LOAD IMAGES
======================================================*/


const lazyImages =
document.querySelectorAll(
"img"
);



lazyImages.forEach(img=>{


img.loading="lazy";


});





/*======================================================
    DISABLE HEAVY EFFECTS ON MOBILE
======================================================*/


function optimizeMobile(){



if(window.innerWidth<600){



document.body.classList.add(
"mobile-device"
);



/*
 уменьшение количества роз
*/


const roses=
document.getElementById(
"roses-container"
);



if(roses){


roses.dataset.speed="slow";


}



}

}



optimizeMobile();



window.addEventListener(

"resize",

optimizeMobile

);





/*======================================================
    CONNECTION CHECK
======================================================*/


function projectStatus(){



const modules={



music:
!!document.getElementById(
"music"
),



map:
!!document.getElementById(
"map"
),



gallery:
!!document.querySelector(
".slider-track"
),



form:
!!document.getElementById(
"rsvpForm"
),



roses:
!!document.getElementById(
"roses-container"
)


};



console.table(modules);



}



window.addEventListener(

"load",

()=>{


setTimeout(

projectStatus,

1500

);


});

/*======================================================
    LOADER FALLBACK
======================================================*/


setTimeout(()=>{


const loader=
document.getElementById(
"loader"
);



if(loader){


loader.style.display=
"none";


}



},7000);

/*======================================================
    FINAL MESSAGE
======================================================*/

console.log(

"%c💍 WEDDING WEBSITE READY",

"color:#ff66aa;font-size:20px;font-weight:bold"

);


console.log(

"%cKirill ❤️ Vika | 27.08.2026",

"color:white;background:#ff66aa;padding:8px"

);

