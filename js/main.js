document.addEventListener("DOMContentLoaded", () => {
    // PASSCODE
    const passcode = document.getElementById("passcode");
    const errorMsg = document.getElementById("error-msg");
    const gateway = document.getElementById("gateway");
    const experience = document.getElementById("experience");
    
    // Normalize function: incredibly forgiving (removes spaces, commas, quotes, special chars except + and /)
    const normalizeCode = (str) => {
        if (!str) return "";
        return str.replace(/[^a-zA-Z0-9+\/]/g, "").trim().toLowerCase();
    };
    
    // The long code normalized to check against
    const rawCode = "26Q5+49Q, Soundarapandian St, Zaffarkhanpet, Kalinga Colony, Ashok Nagar, Chennai, Tamil Nadu 600083enzooreopumpkin73019/09/2024";
    const TARGET = normalizeCode(rawCode);

    passcode.addEventListener("input", (e) => {
        if (normalizeCode(e.target.value) === TARGET) {
            unlockExperience();
        }
    });

    passcode.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.keyCode === 13) {
            e.preventDefault();
            if (normalizeCode(passcode.value) === TARGET) {
                unlockExperience();
            } else {
                errorMsg.classList.remove("hidden");
                gsap.to(passcode, { x: 10, yoyo: true, repeat: 5, duration: 0.05, onComplete: () => {
                    passcode.value = "";
                    setTimeout(() => errorMsg.classList.add("hidden"), 2000);
                }});
            }
        }
    });

    function unlockExperience() {
        gsap.to(gateway, {
            opacity: 0, duration: 1.5, ease: "power2.inOut",
            onComplete: () => {
                gateway.classList.add("hidden");
                experience.classList.remove("hidden");
                initExperience();
            }
        });
    }

    function initExperience() {
        gsap.registerPlugin(ScrollTrigger);

        // Prologue
        gsap.fromTo("#prologue .chapter-title", 
            { opacity: 0, y: 50, filter: "blur(10px)" }, 
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 2 }
        );

        // Horizontal Scroll
        const horizontalSection = document.querySelector("#horizontal-scroll");
        const panels = gsap.utils.toArray("#horizontal-scroll .timeline-panel");
        
        if (panels.length > 0) {
            gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: horizontalSection,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                    end: () => "+=" + horizontalSection.offsetWidth
                }
            });
        }

        // Observer for Fade-ups without heavy GSAP triggers
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        
        document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));

        // Removed Expanding Cards section as it was replaced

        // Countdown Logic (Target: May 9, 2026)
        const targetDate = new Date("May 9, 2026 00:00:00").getTime();
        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minsEl = document.getElementById("minutes");

        if (daysEl) {
            setInterval(() => {
                const now = new Date().getTime();
                const distance = targetDate - now;

                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

                daysEl.innerText = days > 0 ? days : "00";
                hoursEl.innerText = hours < 10 ? "0" + hours : hours;
                minsEl.innerText = minutes < 10 ? "0" + minutes : minutes;
            }, 1000);
        }

        // Letter Opener
        const envelope = document.querySelector(".envelope");
        const letter = document.querySelector(".letter");
        if (envelope && letter) {
            envelope.addEventListener("click", () => {
                envelope.classList.add("hidden");
                letter.classList.remove("hidden");
                if (typeof confetti === 'function') {
                    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#d4af37', '#ffffff'] });
                }
            });
        }

        // VHS Timecode update
        const timeCode = document.querySelector(".time-code");
        if (timeCode) {
            let seconds = 24;
            setInterval(() => {
                seconds++;
                let s = seconds % 60;
                let m = Math.floor(seconds / 60) % 60;
                timeCode.innerText = `00:${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s}`;
            }, 1000);
        }
    }
});