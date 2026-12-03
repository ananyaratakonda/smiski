gsap.registerPlugin(ScrollTrigger);

const zoom = gsap.timeline({
    scrollTrigger: {
        trigger: ".first",
        start: "top top",
        end: "+=350%", // good for mobile too / how much it zooms into smiski head 
        scrub: 1,
        pin: true
    }
});

zoom
    .to(".hero-content", {
        scale: 20, // how much to zoom in
        transformOrigin: "50% 35%", // where zoom in 
        ease: "none"
    })

    .to(".splitview, .whole", {
        opacity: 0,
        ease: "none"
    }, 0);

gsap.from(".secondPage h1, .secondPage p", {
    opacity: 0,
    duration: 1, // eh 
    stagger: 0.3,
    ease: "power1.out", // better than 2
    scrollTrigger: {
        trigger: ".secondPage",
        start: "top 10%",
        toggleActions: "play none none reverse"
    }
});

ScrollTrigger.refresh();