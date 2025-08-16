// const breakText = () => {
//   const wordsHTML = document.getElementById("words");
//   const words = document.getElementById("words").textContent;
//   let clutter = ``;

//   const letters = words.trim().split("");

//   //   console.log(letters);

//   letters.forEach((l) => {
//     clutter += `<span class="letter">${l}</span>`;
//   });
//   console.log(clutter);

//   wordsHTML.innerHTML = clutter;
// };

// // breakText();

// Initialize Lenis
const lenis = new Lenis();

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

gsap.registerPlugin(SplitText);

let headingSplit = SplitText.create("#words", {
  type: "chars, words",
});

let aboutSplit = SplitText.create("#about");
const tl = gsap.timeline();

tl.from(".navbar div", {
  y: -100,
  stagger: 0.2,
  duration: 0.5,
});

tl.to(headingSplit.chars, {
  y: -500,
  autoAlpa: 0,
  stagger: 0.02,
  delay: 0.5,
  duration: 0.5,
});

tl.to(aboutSplit.words, {
  y: -150,
  autoAlpa: 0,
  stagger: 0.01,
  delay: -0.5,
  duration: 0.5,
});

tl.to("#action-btn", {
  y: -10,
  delay: -0.5,
  duration: -0.3,
});

tl.from("img", {
  scale: 0,
  opacity: 0,
  duration: 0.6,
  delay: -0.5,
});

const scrollTL = gsap.timeline({
  scrollTrigger: {
    trigger: "#skill-page",
    pin: true,
    start: "50% 50%",
    end: "250% 50%",
    scrub: 1,
  },
});

scrollTL
  .to("#skill-5", {
    opacity: 1,
    filter: "blur(0px)",
  })
  .to("#skill-12", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-3", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-9", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-1", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-16", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-7", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-14", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-2", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-6", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-11", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-4", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-8", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-10", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-15", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  })
  .to("#skill-13", {
    opacity: 1,
    filter: "blur(0px)",
    delay: -0.3,
  });
