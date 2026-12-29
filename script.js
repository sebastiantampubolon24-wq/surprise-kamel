
// PINDAH HALAMAN
function openPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo(0, 0);
}

// MEMBUKA SURAT
function openLetter() {
    const content = document.getElementById("letterContent");

    content.classList.add("show");

    document.getElementById("letterHint").innerHTML =
        "A special message just for you 💙";

    document.querySelector(".envelope").innerHTML = "💌✨";
}

// MEMUTAR DAN MENGHENTIKAN MUSIK
function toggleMusic() {
    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play()
            .then(function() {
                button.innerHTML = "⏸ Pause Music";
            })
            .catch(function(error) {
                alert("Musik gagal diputar. Periksa file birthday.mp3!");
                console.error(error);
            });
    } else {
        music.pause();
        button.innerHTML = "🎵 Play Music";
    }
}

// ANIMASI PERAYAAN
function celebrate() {
    document.getElementById("finalMessage").innerHTML =
        "Happy Birthday once again, Kamel! 💙✨";

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("span");

        confetti.innerHTML = "✦";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.color = "#d8efff";
        confetti.style.fontSize = "20px";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        confetti.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform: "translateY(100vh) rotate(360deg)",
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(function() {
            confetti.remove();
        }, duration);
    }
}
