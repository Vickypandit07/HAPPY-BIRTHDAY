// ===========================
// ELEMENTS
// ===========================

const boot = document.getElementById("boot");
const bootBtn = document.getElementById("bootBtn");

const main = document.getElementById("main");
const typing = document.getElementById("typing");

const music = document.getElementById("music");

const cakeSection = document.getElementById("cakeSection");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letter");

const proposalScreen = document.getElementById("proposalScreen");

const yesBtn = document.getElementById("yesBtn");

const timeBtn = document.getElementById("timeBtn");

const giftBtn = document.getElementById("giftBtn");
const giftBox = document.getElementById("giftBox");
const finalScreen = document.getElementById("finalScreen");

const foreverScreen = document.getElementById("foreverScreen");
const foreverYes = document.getElementById("foreverYes");
const foreverSure = document.getElementById("foreverSure");

// ===========================
// MATRIX
// ===========================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789❤";

const fontSize = 18;

const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for (let i = 0; i < columns; i++) {

    drops[i] = 1;

}

function drawMatrix() {

    ctx.fillStyle = "rgba(0,0,0,0.05)";

    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#00ff66";

    ctx.font = fontSize+"px monospace";

    for(let i=0;i<drops.length;i++){

        const text = chars.charAt(
            Math.floor(Math.random()*chars.length)
        );

        ctx.fillText(
            text,
            i*fontSize,
            drops[i]*fontSize
        );

        if(
            drops[i]*fontSize > canvas.height
            &&
            Math.random()>0.975
        ){

            drops[i]=0;

        }

        drops[i]++;

    }

}

setInterval(drawMatrix,33);

// ===========================
// TYPEWRITER
// ===========================

const title =
"🎂 Happy Birthday Livanshi ❤️";

let t = 0;

function typeWriter(){

    if(t < title.length){

        typing.innerHTML += title.charAt(t);

        t++;

        setTimeout(typeWriter,90);

    }

}

// ===========================
// ENTER BUTTON
// ===========================

bootBtn.addEventListener("click",()=>{

    boot.style.display="none";

    main.style.display="flex";

    music.play().catch(()=>{});


    typeWriter();

    setTimeout(()=>{

        cakeSection.style.display="block";

    },4000);

    setTimeout(()=>{

        gallery.style.display="block";

    },7000);

    setTimeout(()=>{

        letter.style.display="block";

    },10000);

});

// ===========================
// RESIZE
// ===========================

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});

// ==============================
// PHOTO SLIDER
// ==============================

const photos = [
    "assets/photos/1.jpeg",
    "assets/photos/2.jpeg",
    "assets/photos/3.jpeg",
    "assets/photos/4.jpeg",
    "assets/photos/5.jpeg"
];

const slide = document.getElementById("slide");

let currentPhoto = 0;

setInterval(()=>{

    if(slide){

        currentPhoto++;

        if(currentPhoto>=photos.length){

            currentPhoto=0;

        }

        slide.src = photos[currentPhoto];

    }

},2500);


// ==============================
// FLOATING HEARTS
// ==============================

const heartContainer = document.getElementById("hearts");

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*30)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,350);


// ==============================
// MESSAGE
// ==============================

const message = document.getElementById("messageText");

const text = `

happy birthday bby bc tu kabi kabi mera dimag khaati hai gussa bhi dilati hai or me irritate bhi ho jaata hu but mujhe achha lgta hai jab tu mujhe per dhyaan deti hai mujhe attention deti hai esi he attention deti reh or karti reh preshan mujhe but itna bhi nhi ki such me ho jaau limited me krio nhi to gaand faad dunga and poonam nhi hoti to tu nhi hoti that why poonam is more important then you toh tu yeh mat smjh lio tu poonam se uper hai aayi baat smjh chal ab nikal mera pass word nhi hai likhne ko apna birthday enjoy kar lobehh you ❤️

`;

let index=0;

function typeMessage(){

    if(index<text.length){

        message.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeMessage,30);

    }

}

setTimeout(()=>{

    typeMessage();

},10000);


// ==============================
// CAKE BUTTON
// ==============================

const cakeBtn=document.getElementById("cakeBtn");

cakeBtn.onclick = () => {

    cakeBtn.innerHTML = "🎂 Cake Cut Successfully ❤️";
    cakeBtn.style.background = "hotpink";
    cakeBtn.style.transform = "scale(1.1)";

    startConfetti();
    startFireworks();

    setTimeout(() => {
        document.getElementById("gallery").scrollIntoView({
            behavior: "smooth"
        });
    }, 1500);

};

// ==================================
// BALLOONS
// ==================================

const balloons=document.getElementById("balloons");

function createBalloon(){

const b=document.createElement("div");

b.className="balloon";

const arr=["🎈","🎈","🎈","🎈","❤️"];

b.innerHTML=arr[Math.floor(Math.random()*arr.length)];

b.style.left=Math.random()*100+"vw";

b.style.animationDuration=(6+Math.random()*4)+"s";

balloons.appendChild(b);

setTimeout(()=>{

b.remove();

},10000);

}

setInterval(createBalloon,900);

// ==================================
// GIFT
// ==================================

// ==============================
// GIFT BOX
// ==============================


giftBtn.addEventListener("click", () => {

    giftBtn.style.display = "none";

    giftBox.style.display = "flex";

});

giftBox.addEventListener("click", () => {

    if (navigator.vibrate) {
        navigator.vibrate([200, 100,
            200
        ]);
    }

    giftBox.innerHTML = "✨";
    giftBox.style.filter = "drop-shadow(0 0 40px gold)";
    giftBox.style.transform = "translate(-50%,-50%) scale(2)";
    giftBox.style.opacity = "0";

    setTimeout(() => {

        giftBox.style.display = "none";

        foreverScreen.style.display = "flex";

        speakBirthdayWish();

        startFireworks();
        startConfetti();

    },800);

});

// ======================================
// FIREWORK ENGINE
// ======================================

const fireCanvas = document.getElementById("fireworks");

const fireCtx = fireCanvas.getContext("2d");

fireCanvas.width = window.innerWidth;

fireCanvas.height = window.innerHeight;

const particles=[];

class Particle{

constructor(x,y,color){

this.x=x;
this.y=y;

this.color=color;

this.radius=2+Math.random()*3;

this.speedX=(Math.random()-0.5)*8;

this.speedY=(Math.random()-0.5)*8;

this.life=100;

}

update(){

this.x+=this.speedX;

this.y+=this.speedY;

this.life--;

}

draw(){

fireCtx.beginPath();

fireCtx.arc(this.x,this.y,this.radius,0,Math.PI*2);

fireCtx.fillStyle=this.color;

fireCtx.fill();

}

}

function explode(x,y){

const colors=[

"#ff0000",

"#00ff00",

"#00ccff",

"#ffff00",

"#ff00ff",

"#ffffff"

];

for(let i=0;i<120;i++){

particles.push(

new Particle(

x,

y,

colors[Math.floor(Math.random()*colors.length)]

)

);

}

}

function animateFireworks(){

fireCtx.clearRect(

0,

0,

fireCanvas.width,

fireCanvas.height

);

for(let i=particles.length-1;i>=0;i--){

particles[i].update();

particles[i].draw();

if(particles[i].life<=0){

particles.splice(i,1);

}

}

requestAnimationFrame(

animateFireworks

);

}

animateFireworks();


window.addEventListener("resize",()=>{

fireCanvas.width=window.innerWidth;

fireCanvas.height=window.innerHeight;

});

// ======================================
// FLASH EFFECT
// ======================================

const flash = document.getElementById("flash");

function flashScreen(){

    flash.style.opacity = "1";

    setTimeout(()=>{

        flash.style.opacity = "0";

    },150);

}

// ======================================
// UPDATE FIREWORK FUNCTION
// ======================================

let fireworkInterval = null;

function startFireworks(){

    if(fireworkInterval) return;

    fireworkInterval = setInterval(()=>{

        explode(

            Math.random()*window.innerWidth,

            Math.random()*window.innerHeight/2

        );

        flashScreen();

    },700);

}

// ======================================
// MUSIC CONTROL
// ======================================

const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = ()=>{

    if(music.paused){

        music.play();

        musicBtn.innerHTML="🔊 Music";

    }else{

        music.pause();

        musicBtn.innerHTML="🔈 Play";

    }

};

// ======================================
// FULLSCREEN
// ======================================

const fullBtn = document.getElementById("fullBtn");

fullBtn.onclick = ()=>{

    if(!document.fullscreenElement){

        document.documentElement.requestFullscreen();

    }else{

        document.exitFullscreen();

    }

};

// ======================================
// PHOTO LIGHTBOX
// ======================================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

if (slide && lightbox && lightboxImg && closeLightbox) {

    slide.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = slide.src;

    });

    closeLightbox.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.style.display = "none";

        }

    });

}

// ======================================
// CONFETTI
// ======================================

const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

const confetti = [];

class Confetti{

    constructor(){

        this.x = Math.random()*confettiCanvas.width;
        this.y = -20;

        this.size = 5 + Math.random()*8;

        this.speed = 2 + Math.random()*4;

        this.color = `hsl(${Math.random()*360},100%,50%)`;

    }

    update(){

        this.y += this.speed;

    }

    draw(){

        confettiCtx.fillStyle = this.color;

        confettiCtx.fillRect(
            this.x,
            this.y,
            this.size,
            this.size
        );

    }

}

function startConfetti(){

    setInterval(()=>{

        confetti.push(new Confetti());

    },120);

    animateConfetti();

}

function animateConfetti(){

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    for(let i=confetti.length-1;i>=0;i--){

        confetti[i].update();

        confetti[i].draw();

        if(confetti[i].y > confettiCanvas.height){

            confetti.splice(i,1);

        }

    }

    requestAnimationFrame(animateConfetti);

}

window.addEventListener("resize",()=>{

    confettiCanvas.width = window.innerWidth;

    confettiCanvas.height = window.innerHeight;

});

// ======================================
// AI BIRTHDAY VOICE
// ======================================

function speakBirthdayWish(){

    if(!("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const wish = new SpeechSynthesisUtterance(

        "Happy Birthday Livanshi. This surprise is specially made by Vicky. Wishing you lots of happiness, smiles and beautiful memories. Have an amazing birthday."

    );

    wish.lang = "en-US";
    wish.rate = 0.9;
    wish.pitch = 1.2;
    wish.volume = 1;

    speechSynthesis.speak(wish);

}

// ======================================
// PROPOSAL BUTTONS
// ======================================

yesBtn.addEventListener("click", () => {

    proposalScreen.innerHTML = `
        <div class="proposalBox">
            <h1>💖</h1>
            <h2>Yayyyy ❤️</h2>
            <p>
                You just made me the happiest person in the world.
                <br><br>
                I Love You So Much ❤️
                <br><br>
                Thank You For Accepting Me.
                <br><br>
                Forever Yours ❤️
                <br><br>
                — Vicky
            </p>
        </div>
    `;

});

timeBtn.addEventListener("click", () => {

    proposalScreen.innerHTML = `
        <div class="proposalBox">
            <h1>🤍</h1>
            <h2>No Problem ❤️</h2>
            <p>
                Take all the time you need.
                <br><br>
                Your happiness is more important to me.
                <br><br>
                Happy Birthday ❤️
                <br><br>
                — Vicky
            </p>
        </div>
    `;

});

// ==============================
// FOREVER QUESTION
// ==============================

foreverYes.addEventListener("click", () => {

    foreverScreen.style.display = "none";

    proposalScreen.style.display = "flex";

    proposalScreen.style.flexDirection = "column";

});

foreverSure.addEventListener("click", () => {

    foreverScreen.style.display = "none";

    proposalScreen.style.display = "flex";

    proposalScreen.style.flexDirection = "column";

});

console.log(foreverYes);
console.log(foreverSure);