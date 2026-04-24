gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    initAnimations();
});

function initAnimations() {
    const heroTL = gsap.timeline({
        defaults: { ease: "power4.out", duration: 1.5 }
    });

    heroTL
        .from(".hero-title", {
            y: 100,
            opacity: 0,
            delay: 0.5
        })
        .from(".hero-subtitle", {
            opacity: 0,
            y: 20,
        }, "-=1")
        .from(".box", {
            opacity: 0,
            scale: 0.5,
            x: (i) => [ -200, 200, -100 ][i],
            y: (i) => [ -100, 100, 200 ][i],
            rotation: (i) => [ -45, 45, -90 ][i],
            stagger: 0.2,
            duration: 2
        }, "-=1.2");


    const featureCards = gsap.utils.toArray('.feature-card');
    
    featureCards.forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                toggleActions: "play none none none",
            },
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            delay: i * 0.1
        });
    });


    const horizontalContainer = document.querySelector(".horizontal-container");
    const panels = gsap.utils.toArray(".panel");
    
    const horizontalScrollTL = gsap.timeline({
        scrollTrigger: {
            trigger: "#gallery",
            pin: true,
            scrub: 1,
            snap: 1 / (panels.length - 1),
            end: () => "+=" + horizontalContainer.offsetWidth
        }
    });

    horizontalScrollTL.to(horizontalContainer, {
        x: () => -(horizontalContainer.scrollWidth - window.innerWidth),
        ease: "none"
    });

    panels.forEach((panel, i) => {
        const text = panel.querySelector(".panel-inner");

        gsap.from(text, {
            scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalScrollTL,
                start: "left center",
                end: "right center",
                toggleActions: "play reverse play reverse",
            },
            opacity: 0,
            y: 50,
            duration: 0.5
        });

        if (i === panels.length - 1) {
            gsap.to(panel.querySelector(".image-placeholder"), {
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: horizontalScrollTL,
                    start: "left left",
                    end: "right right",
                    scrub: true
                },
                scale: 1.2,
                ease: "power1.inOut"
            });
        }
    });


    const ctaTL = gsap.timeline({
        scrollTrigger: {
            trigger: "#cta",
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: true,
        }
    });

    ctaTL
        .to(".cta-title", {
            scale: 0.5,
            y: -150,
            opacity: 0.8,
            duration: 1
        })
        .from(".cta-button", {
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.7)"
        }, "-=0.5")
        .to("#cta", {
            backgroundColor: "#1e1b4b",
            duration: 1
        }, "-=1");
}
