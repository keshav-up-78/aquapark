// Smooth Scroll Navigation

// document.querySelectorAll('nav a').forEach(link => {

//     link.addEventListener('click', function(e) {

//         e.preventDefault();

//         const targetId = this.getAttribute('href');

//         if(targetId !== "#"){

//             document.querySelector(targetId)
//             .scrollIntoView({
//                 behavior: "smooth"
//             });

//         }

//     });

// });



// Navbar Shadow On Scroll

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 4px 20px rgba(0,0,0,0.15)";

    }
    else{

        navbar.style.boxShadow =
        "0 2px 15px rgba(0,0,0,0.08)";

    }

});


// Button Click Effects

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform = "scale(0.95)";

        setTimeout(() => {

            btn.style.transform = "scale(1)";

        },150);

    });

});


// FAQ Auto Close

const detailsElements =
document.querySelectorAll("details");

detailsElements.forEach(target => {

    target.addEventListener("toggle", () => {

        if(target.open){

            detailsElements.forEach(item => {

                if(item !== target){

                    item.removeAttribute("open");

                }

            });

        }

    });

});


// Page Load Animation

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});