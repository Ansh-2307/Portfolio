let cards = document.querySelectorAll(".card");
let overlay = document.querySelector("#overlay");
let popupBox = document.querySelector("#popup");
let closeButton = document.querySelector("#closeBtn");
let popHeading = document.querySelector("#popupTitle");
let popContent = document.querySelector("#popupContent");
let readMore = document.querySelector("#readMoreText");
let aboutMore = document.querySelector("#aboutMore");
let readLess = document.querySelector("#readLess");
cards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.15}s`;
});
cards.forEach((crd) => {

  crd.addEventListener("mouseover", () => {
    crd.style.transform = "scale(1.1)";
  });

  crd.addEventListener("mouseout", () => {
    crd.style.transform = "scale(1)";
  });

  crd.addEventListener("click", () => {
    let type = crd.dataset.card;

    if (type === "academics") {
      popHeading.innerText = "Academics";
      popContent.innerHTML = `
        <p>
          I am currently a first-year student at IIT Bhubaneswar,
          pursuing a B.Tech degree in Mechanical Engineering.
        </p>
      `;
    }

    else if (type === "skills") {
      popHeading.innerText = "Skills";
      popContent.innerHTML = `
        <p>Frontend: HTML, CSS, JavaScript</p>
        <p>Programming: C, learning C++</p>
      `;
    }

    else if (type === "projects") {
      popHeading.innerText = "Projects";
      popContent.innerHTML = `
        <ul>
          <li>My Portfolio Website</li>
          <li>
            <a href="https://ansh-2307.github.io/TicTacToe/" target="_blank">
              Tic-Tac-Toe Game
            </a>
          </li>
        </ul>
      `;
      let listItems = popContent.querySelectorAll("li");
      listItems.forEach((li) => {
        li.classList.add("listHover");

      })
    }


    overlay.classList.remove("hidden");
    popupBox.classList.remove("hidden");
  });

});


closeButton.addEventListener("click", () => {
  overlay.classList.add("hidden");
  popupBox.classList.add("hidden");
});
overlay.addEventListener("click", () => {
  overlay.classList.add("hidden");
  popupBox.classList.add("hidden");
})
readMore.addEventListener("click", () => {
  aboutMore.style.maxHeight = "300px";
  aboutMore.style.opacity = "1";
  aboutMore.classList.remove("hidden");
  readMore.classList.add("hidden");
})
readLess.addEventListener("click", () => {
  aboutMore.style.maxHeight = "0";
  aboutMore.style.opacity = "0";
  aboutMore.classList.add("hidden");
  readMore.classList.remove("hidden");
})

const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;

    if (elementTop < windowHeight - 100 && elementBottom > 100) {
      element.classList.add("active");
    }
    else {
      element.classList.remove("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
window.addEventListener("load", () => {
  document.querySelector(".hero-text").classList.add("hero-show");
  document.querySelector(".hero-img").classList.add("hero-show");
});
readMore.addEventListener("click", () => {
  aboutMore.classList.add("show");
  readMore.style.display = "none";
});

readLess.addEventListener("click", () => {
  aboutMore.classList.remove("show");
  readMore.style.display = "inline-block";
});


