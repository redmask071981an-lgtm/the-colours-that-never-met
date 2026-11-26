
/* =========================================
   THE COLOURS THAT NEVER MET
   WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. PAGE TRANSITIONS
========================================= */

const navigationLinks = document.querySelectorAll(
    ".begin-button, .memory-next, .back-button, .continue-button"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        // Allow browser shortcuts and new-tab clicks
        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.metaKey ||
            event.button !== 0 ||
            link.target === "_blank" ||
            link.hasAttribute("download")
        ) {
            return;
        }

        const destination = new URL(link.href);

        // Don't animate external websites or same-page links
        if (
            destination.origin !== window.location.origin ||
            destination.hash
        ) {
            return;
        }

        event.preventDefault();

        if (reducedMotion) {
            window.location.href = link.href;
            return;
        }

        document.body.classList.add("page-transition");

        setTimeout(function () {
            window.location.href = link.href;
        }, 1000);

    });

});


/* =========================================
   2. FALLING RED PARTICLES
   OPENING PAGE ONLY
========================================= */

const canvas = document.querySelector("#particles");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let animationFrame;

    const particleCount = 35;
    const particles = [];

    function resizeCanvas() {

        const pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * pixelRatio;
        canvas.height = height * pixelRatio;

        canvas.style.width = width + "px";
        canvas.style.height = height + "px";

        ctx.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );

    }


    function createParticle(randomPosition = false) {

        return {
            x: Math.random() * width,

            y: randomPosition
                ? Math.random() * height
                : -20,

            size: Math.random() * 3 + 1,

            speed: Math.random() * 0.8 + 0.3,

            drift: Math.random() * 0.5 - 0.25,

            rotation: Math.random() * Math.PI * 2,

            rotationSpeed:
                (Math.random() - 0.5) * 0.025,

            opacity: Math.random() * 0.5 + 0.2
        };

    }


    function initializeParticles() {

        particles.length = 0;

        for (let i = 0; i < particleCount; i++) {

            particles.push(createParticle(true));

        }

    }


    function drawParticle(particle) {

        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.rotate(particle.rotation);

        ctx.globalAlpha = particle.opacity;

        ctx.fillStyle = "#d52d50";

        // Small falling petal shape
        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            particle.size,
            particle.size * 2,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();

    }


    function animateParticles() {

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle) {

            particle.y += particle.speed;

            particle.x += particle.drift;

            particle.rotation += particle.rotationSpeed;

            drawParticle(particle);

            if (particle.y > height + 20) {

                Object.assign(
                    particle,
                    createParticle(false)
                );

            }

        });

        animationFrame = requestAnimationFrame(
            animateParticles
        );

    }


    resizeCanvas();

    initializeParticles();

    if (!reducedMotion) {

        animateParticles();

    } else {

        particles.forEach(drawParticle);

    }


    window.addEventListener("resize", function () {

        resizeCanvas();

        initializeParticles();

        if (reducedMotion) {

            ctx.clearRect(0, 0, width, height);

            particles.forEach(drawParticle);

        }

    });

}
/* Memory 07 / transition / final — shared script */
(function () {
  document.documentElement.classList.add("m07-js");

  /* ---------- photographs: try the usual folders until one works ---------- */
  var folders = ["video/", "", "media/", "images/", "photos/", "assets/"];
  document.querySelectorAll("img[data-file]").forEach(function (img) {
    var name = img.getAttribute("data-file");
    var i = 0;
    img.addEventListener("error", function () {
      i++;
      if (i < folders.length) img.src = folders[i] + name;
    });
    img.src = folders[0] + name;
  });

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll(".m07-reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- photo swing when tapped ---------- */
  document.querySelectorAll(".m07-photo-paper img").forEach(function (photo) {
    var hanger = photo.closest(".m07-hanging-item");
    photo.addEventListener("click", function () {
      hanger.classList.remove("is-touched");
      void hanger.offsetWidth;
      hanger.classList.add("is-touched");
    });
    hanger.addEventListener("animationend", function (e) {
      if (e.animationName === "m07-photo-swing") hanger.classList.remove("is-touched");
    });
  });

  /* ---------- the red thread ---------- */
  var stage = document.querySelector(".m07-hanging-stage");
  if (!stage) return;

  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "m07-string-art");
  svg.setAttribute("aria-hidden", "true");
  var shadow = document.createElementNS(NS, "path");
  shadow.setAttribute("class", "m07-string-shadow");
  var main = document.createElementNS(NS, "path");
  main.setAttribute("class", "m07-string-main");
  svg.appendChild(shadow);
  svg.appendChild(main);
  stage.insertBefore(svg, stage.firstChild);

  function rng(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  function wobble(a, b, rand, amp, sag) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var n = Math.max(4, Math.round(len / 24));
    var pts = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n;
      var kink = (i === 0 || i === n) ? 0 : (rand() - 0.5) * 2 * amp;
      pts.push({
        x: a.x + dx * t + nx * kink,
        y: a.y + dy * t + ny * kink + Math.sin(Math.PI * t) * sag
      });
    }
    return pts;
  }

  function toPath(pts) {
    return pts.map(function (p, i) {
      return (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1);
    }).join(" ");
  }

  function pinCentre(fig, box) {
    var r = fig.querySelector(".m07-pin").getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  }

  function draw() {
    var box = stage.getBoundingClientRect();
    var p1 = pinCentre(stage.querySelector(".m07-photo-left"), box);
    var p2 = pinCentre(stage.querySelector(".m07-photo-right"), box);
    var p3 = pinCentre(stage.querySelector(".m07-video-hanger"), box);

    svg.setAttribute("width", box.width);
    svg.setAttribute("height", box.height);

    var rand = rng(70726);
    var knot = { x: (p1.x + p2.x) / 2, y: Math.min(p1.y, p2.y) - 34 };

    var top = wobble(p1, knot, rand, 4.5, 8)
      .concat(wobble(knot, p2, rand, 4.5, 8).slice(1));
    var drop = wobble(knot, p3, rand, 3, 0);

    var d = toPath(top) + " " + toPath(drop);
    main.setAttribute("d", d);
    shadow.setAttribute("d", d);
    shadow.setAttribute("transform", "translate(0 4)");
  }

  draw();
  window.addEventListener("load", draw);
  window.addEventListener("resize", draw);
  stage.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("load", draw);
  });
  if ("ResizeObserver" in window) new ResizeObserver(draw).observe(stage);
})();

/* =========================================
   3. FINAL PAGE — EMAIL RESPONSE SYSTEM
   Sends Ruri's selected answer to Red Mask
========================================= */

(function () {

    const receiverEmail = "redmask071981an@gmail.com";

    const yesButton = document.getElementById("yes-button");
    const timeButton = document.getElementById("time-button");
    const noButton = document.getElementById("no-button");

    // Run only on the final page.
    if (!yesButton || !timeButton || !noButton) {
        return;
    }

    const buttons = [yesButton, timeButton, noButton];

    const panel = document.getElementById("response-panel");
    const title = document.getElementById("response-title");
    const text = document.getElementById("response-text");

    let isSending = false;

    async function sendRuriAnswer(choice, message) {

        if (isSending) return;

        isSending = true;

        buttons.forEach(function (button) {
            button.disabled = true;
        });

        if (panel) panel.hidden = false;
        if (title) title.textContent = "Sending your answer...";
        if (text) text.textContent = "Please wait a moment.";

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/" + receiverEmail,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({

                        name: "Ruri",

                        _subject: "A response to my letter — The Colours That Never Met",

                        _template: "table",

                        choice: choice,

                        message: message

                    })
                }
            );

            const result = await response.json();

            if (!response.ok || result.success !== true &&
                result.success !== "true") {
                throw new Error(
                    result.message || "FormSubmit rejected the request."
                );
            }

            if (title) {
                title.textContent = "Answer sent successfully ♡";
            }

            if (text) {
                text.textContent =
                    "Your answer has been sent. Thank you, Ruri.";
            }

            console.log("Answer successfully submitted to FormSubmit.");

        } catch (error) {

            console.error("Email submission error:", error);

            if (title) {
                title.textContent = "Your answer could not be sent.";
            }

            if (text) {
                text.textContent =
                    "Please check your connection and try again.";
            }

            isSending = false;

            buttons.forEach(function (button) {
                button.disabled = false;
            });

        }

    }

    yesButton.addEventListener("click", function () {
        sendRuriAnswer(
            "YES",
            "Ruri selected YES."
        );
    });

    timeButton.addEventListener("click", function () {
        sendRuriAnswer(
            "NO, I NEED TIME",
            "Ruri selected that she needs time."
        );
    });

    noButton.addEventListener("click", function () {
        sendRuriAnswer(
            "I DON'T FEEL THE SAME",
            "Ruri selected that she doesn't feel the same."
        );
    });

})();
