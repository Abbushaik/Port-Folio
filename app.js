// Disable right-click on entire website
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});



/*Pre loader Code Starts */
function loader() {
  document.querySelector(".loader-container").classList.add("fade-out");
}
window.addEventListener("load", function () {
  setInterval(loader, 1500);
});
/*Pre loader ends */

/*Hamburger Code Starts*/
const openMenu = document.querySelector("#menu");
const navbar = document.querySelector(".navbar");
const closeMenu = document.querySelector("#closeMenu");
openMenu.addEventListener("click", () => {
  navbar.classList.toggle("nav-toggle");
  openMenu.style.display = "none";
  closeMenu.style.display = "block";
});
closeMenu.addEventListener("click", () => {
  navbar.classList.toggle("nav-toggle");
  openMenu.style.display = "block";
  closeMenu.style.display = "none";
});

/*Hamburger Code Ends*/

/*Typing Text Code Starts*/
var typed = new Typed(".typing-text", {
  strings: ["I'm a Full Stack Engineer.", "I build secure, scalable web apps."],
  loop: true,
  typeSpeed: 60, // Slower typing for all lines
  backSpeed: 30, // Smooth backspacing
  backDelay: 2000, // Longer pause before deleting
  startDelay: 500, // Optional: slight delay before first string starts
});
/*Typing Text Code Ends*/

/*Sending Email*/
var submit = document.querySelector(".contact .button-area button");
submit.addEventListener("click", (event) => {
  event.preventDefault();
  var params = {
    from_name: document.getElementById("fullName").value,
    email_id: document.getElementById("email_id").value,
    message: document.getElementById("message").value,
  };
  emailjs
    .send("service_ttdipjf", "template_4hnur9v", params)
    .then(function (res) {
      alert("Success! " + res.status);
    });
});

/*         NAVBAR ACTIVE ON SCROLL            */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* Auto-scroll for projects */
const scroller = document.querySelector(".auto-scroll");
let scrollAmount = 0;

setInterval(() => {
  scrollAmount += 1;

  scroller.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });

  if (scrollAmount >= scroller.scrollWidth - scroller.clientWidth) {
    scrollAmount = 0;
  }
}, 25); // speed (smaller = faster)
