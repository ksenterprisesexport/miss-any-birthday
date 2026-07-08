const giftBtn = document.getElementById("giftBtn");
const surprise = document.getElementById("surprise");
const music = document.getElementById("bgMusic");

// First click starts music
document.body.addEventListener(
  "click",
  () => {
    music.play().catch(() => {});
  },
  { once: true }
);

// Gift Button
giftBtn.addEventListener("click", () => {

  giftBtn.disabled = true;

  giftBtn.innerHTML = "🎉 Happy Birthday 🎉";

  surprise.style.display = "block";

  surprise.scrollIntoView({
    behavior: "smooth",
  });

  createHearts();

  // Gallery Scroll
  setTimeout(() => {

    document
      .querySelector(".gallery")
      .scrollIntoView({
        behavior: "smooth",
      });

    autoScroll();

  }, 2500);

});

// Floating Hearts
function createHearts() {

  const hearts = document.querySelector(".hearts");

  for (let i = 0; i < 40; i++) {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💖";

    heart.style.left =
      Math.random() * 100 + "vw";

    heart.style.fontSize =
      20 + Math.random() * 20 + "px";

    heart.style.animationDuration =
      4 + Math.random() * 4 + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 9000);

  }

}

// Auto Scroll
function autoScroll() {

    let speed = 2;

    function scroll() {

        window.scrollBy(0, speed);

        if (
            window.innerHeight + window.scrollY <
            document.body.scrollHeight
        ) {

            requestAnimationFrame(scroll);

        } else {

            setTimeout(() => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }, 2000);

        }

    }

    requestAnimationFrame(scroll);

}
