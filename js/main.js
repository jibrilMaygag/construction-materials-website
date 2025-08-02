"use strict";

const btns = document.querySelectorAll(".btn");
const leftToRight = document.querySelectorAll(".left-to-right");
const rightToLeft = document.querySelectorAll(".right-to-left");
const skillsSection = document.querySelector(".skills__container");
const cardContainer = document.querySelector(".card_section"); // FIXED selector
const SPEEDFACTOR = 7;

// Buttons active toggle
btns.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const href = btn.getAttribute("href");
    if (href.startsWith("#")) {
      e.preventDefault(); // only stop default if internal section
      btns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      // Optionally: scroll to section here
    }
  });
});

// // Intersection Observer for skills animation
// let isSkillsVisible = false;
// const observer = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       isSkillsVisible = entry.isIntersecting;
//     });
//   },
//   { threshold: 0.2 }
// );
// if (skillsSection) observer.observe(skillsSection);

// let baseScroll = null;
// let prevScrollY = window.scrollY;
// let scrollX = 0;

// window.addEventListener("scroll", () => {
//   const currentScrollY = window.scrollY;

//   // Skills animation
//   if (isSkillsVisible) {
//     if (baseScroll === null) baseScroll = currentScrollY;

//     let scrollDiff = currentScrollY - baseScroll;
//     const maxMove = window.innerWidth;
//     scrollDiff = Math.min(Math.max(scrollDiff, -maxMove), maxMove);

//     leftToRight.forEach((skill) => {
//       skill.style.transform = `translateX(${scrollDiff}px)`;
//     });

//     rightToLeft.forEach((skill) => {
//       skill.style.transform = `translateX(${-scrollDiff}px)`;
//     });
//   } else {
//     baseScroll = null;
//   }

//   // Card container horizontal movement
//   const isScrollingDown = currentScrollY > prevScrollY;
//   prevScrollY = currentScrollY;

//   if (cardContainer) {
//     if (isScrollingDown) scrollX += SPEEDFACTOR;
//     else scrollX -= SPEEDFACTOR;

//     const maxScrollX = window.innerWidth / 2;
//     if (scrollX > maxScrollX) scrollX = maxScrollX;
//     if (scrollX < -maxScrollX) scrollX = -maxScrollX;

//     cardContainer.style.transform = `translateX(${scrollX}px)`;
//   }
// });
