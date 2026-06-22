/*=========================================
            SPECIAL DELIVERY
=========================================*/


// -----------------------------
// Screens
// -----------------------------

const landing = document.getElementById("landing");
const verification = document.getElementById("verification");
const loading = document.getElementById("loading");
const delivery = document.getElementById("delivery");
const complete = document.getElementById("complete");
// -----------------------------
// Letter Buttons
// -----------------------------

const videoBtn = document.getElementById("videoBtn");
const pdfBtn = document.getElementById("pdfBtn");


// -----------------------------
// Buttons
// -----------------------------

const beginBtn = document.getElementById("beginBtn");
const verifyBtn = document.getElementById("verifyBtn");


// -----------------------------
// Inputs
// -----------------------------

const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");

const errorMessage = document.getElementById("errorMessage");

const progressBar = document.querySelector(".progress-bar");



// ====================================================
// CHANGE THESE VALUES ONLY
// ====================================================

const DOB = {

    day: "22",

    month: "06",

    year: "2000"

};



// ====================================================
// Utility
// ====================================================

function showScreen(screen){

    document.querySelectorAll(".screen").forEach(section=>{

        section.classList.remove("active");

    });

    screen.classList.add("active");

}



// ====================================================
// Landing Button
// ====================================================

beginBtn.addEventListener("click",()=>{

    showScreen(verification);

});




// ====================================================
// Verify Birthday
// ====================================================

verifyBtn.addEventListener("click",()=>{

    if(

        day.value === DOB.day &&

        month.value === DOB.month &&

        year.value === DOB.year

    ){

        errorMessage.textContent="";

        showLoading();

    }

    else{

        errorMessage.textContent="Identity Verification Failed";

        shakeInputs();

    }

});




// ====================================================
// Shake Inputs
// ====================================================

function shakeInputs(){

    document.querySelector(".inputs").animate(

        [

            {transform:"translateX(0)"},

            {transform:"translateX(-10px)"},

            {transform:"translateX(10px)"},

            {transform:"translateX(-10px)"},

            {transform:"translateX(0)"}

        ],

        {

            duration:400

        }

    );

}



// ====================================================
// Loading
// ====================================================

function showLoading(){

    showScreen(loading);

    progressBar.style.width="0%";

    let progress=0;

    const interval=setInterval(()=>{

        progress+=2;

        progressBar.style.width=progress+"%";

        if(progress>=100){

            clearInterval(interval);

            setTimeout(()=>{

                showScreen(delivery);

            },500);

        }

    },40);

}

/*=========================================
        ENVELOPE INTERACTION
=========================================*/

const envelope = document.getElementById("envelope");

const flap = document.querySelector(".envelope-flap");

const seal = document.querySelector(".seal");

const deliveryContent = document.getElementById("deliveryContent");


envelope.addEventListener("click", () => {

    flap.style.transform = "rotateX(180deg)";

    seal.style.opacity = "0";

    setTimeout(() => {

       deliveryContent.classList.remove("hidden");

setTimeout(()=>{

    deliveryContent.classList.add("show");

},100);

    }, 700);

});


/*=========================================
        FINAL DELIVERY
=========================================*/

function finishDelivery(filePath){

    // Show the final screen
    showScreen(complete);

    // Wait a little so she can read it
    setTimeout(() => {

        window.open(filePath, "_blank");

    }, 2000);

}


// -----------------------------
// Birthday Message
// -----------------------------

videoBtn.addEventListener("click", () => {

    finishDelivery("downloads/Birthday_Message.mp4");

});


// -----------------------------
// Special Delivery PDF
// -----------------------------

pdfBtn.addEventListener("click", () => {

    finishDelivery("downloads/Special_Delivery.pdf");

});