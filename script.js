
function unlockGift() {
  const password = document.getElementById("password").value.trim();

  if (password.toLowerCase() === "laddu") {
    document.body.classList.add("unlocked-page");
    const container = document.querySelector(".container");

    Array.from(container.children).forEach((element) => {
      if (element.id !== "giftPage") {
        element.style.display = "none";
      }
    });

    document.getElementById("giftPage").style.display = "block";

  } else {
    document.getElementById("message").innerHTML =
      "Wrong password! Malla try chey ra idiot 😂";
  }
}

function showLetter() {
  const giftPage = document.getElementById("giftPage");

  document.body.classList.remove("unlocked-page");
  document.body.classList.add("letter-page");

  giftPage.innerHTML = `
    <div class="stars">✦ ✧ ⋆ ✦</div>

    <h1>Arey oooooooo</h1>

    <div class="letter">
      <h2>Pandhi</h2>

      <p>
        First of all, congratulations!
        Nannu inni months nunchi baristhunandhuku
      </p>

      <p>But jokes apart...</p>

      <p>Thank you for coming into my life. ❤️</p>

      <p>
        Thank you rahh nen ntha irritate chesina barinchinandhuku
        and nvu nannu tease chesina irritate chesina thitina kuda manchiga anipisthadhi heheee
      </p>

      <p>
        Especially, thank you asal avvr leru aney tymm lo nak oka support gahh unnav
        kani na valla and na questions valla nik m anna ibbbandhi iyyiuntey kshamincheseyandi
      </p>

      <p>
        Niku ye situation ochina nenu unta frst sir garu mak cheppandi anni jara
      </p>

      <p>
        Nannu nvu thituukunna m ley na bhayam okkatey na anna frnds ndhar vadhili vellaru
        and nvu kuda ala ney velthav mo ani ntey thappithey nvu ntey chala ntey chala istam ra
        bangaram
      </p>

      <p>Ila ney nannu irritate chesthu undu 😂</p>

      <h2>Happy New Year Harsha garuuuuuuuuuuuuu 🎆</h2>

      <p>— Your favourite irritating person 😂</p>
    </div>

    <div class="final-wish">
      <div class="stars">✦ ✧ ⋆ ✦ ✧</div>

      <h1>HAPPY NEW YEAR 🎆</h1>

      <h2>Harsha Garuuuuu! 💜</h2>

      <p>
        New year, new memories,
        same irritating friend! 😂
      </p>

      <p>
        Thank you for being a part of my life. 🥹
      </p>

      <h2>Stay happy. Stay the same with me. ❤️</h2>

      <div class="signature">
        Made with love, laughter & a little
        overthinking — Anu ❤️
      </div>
    </div>

    <canvas id="fireworks"></canvas>
  `;

  startFireworks();
}

function startFireworks() {
  const canvas = document.getElementById("fireworks");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (startFireworks.intervalId) {
    clearInterval(startFireworks.intervalId);
  }

  if (startFireworks.frameId) {
    cancelAnimationFrame(startFireworks.frameId);
  }

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const particles = [];
  const colors = ["#ff75d8", "#b78aff", "#ffd166", "#75eaff"];

  function burst() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.65;

    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 60,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.025;
      particle.life--;

      ctx.globalAlpha = particle.life / 60;
      ctx.fillStyle = particle.color;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
      ctx.fill();

      if (particle.life <= 0) {
        particles.splice(index, 1);
      }
    });

    ctx.globalAlpha = 1;
    startFireworks.frameId = requestAnimationFrame(animate);
  }

  startFireworks.intervalId = setInterval(burst, 900);
  animate();
}

function startGalaxy() {
  const canvas = document.getElementById("galaxy");
  const ctx = canvas.getContext("2d");
  const stars = [];
  const particleCount = window.innerWidth < 600 ? 55 : 90;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function resetStars() {
    stars.length = 0;
    for (let i = 0; i < particleCount; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.35 + 0.25,
        speed: Math.random() * 0.15 + 0.04,
        alpha: Math.random() * 0.7 + 0.25,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const isLetter = document.body.classList.contains("letter-page");
    const isWelcome = document.body.classList.contains("unlocked-page");
    const palette = isLetter
      ? ["#a98aff", "#e8a6ff", "#7b89ff"]
      : isWelcome
        ? ["#d39cff", "#b67cff", "#ff93cb"]
        : ["#bfa8ff", "#8f91ff", "#e99de5"];

    stars.forEach((star) => {
      star.y += star.speed;
      if (star.y > window.innerHeight + 3) {
        star.y = -3;
        star.x = Math.random() * window.innerWidth;
      }

      const twinkle = 0.6 + Math.sin(star.pulse) * 0.35;
      star.pulse += 0.012;

      ctx.globalAlpha = star.alpha * twinkle;
      ctx.fillStyle = palette[Math.floor(star.x + star.y) % palette.length];
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  resizeCanvas();
  resetStars();
  window.addEventListener("resize", () => {
    resizeCanvas();
    resetStars();
  });
  animate();
}

startGalaxy();
