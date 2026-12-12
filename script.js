
fetch('./smiskiData.json')
    .then(response => response.json())
    .then(smiskiData => {
        const heroSmiski = document.getElementById("smiski");

        const pearl = smiskiData.find(
            smiski => smiski.name === "Pearl Smiski"
        );

        if (pearl && heroSmiski) {
            heroSmiski.src = pearl.svg;
            heroSmiski.alt = pearl.alt || pearl.name;
        }

        const gallery = document.getElementById('gallery-track');

        smiskiData
            .filter(smiski => smiski.inGallery === true)
            .forEach(smiski => {

                const galleryItem = document.createElement('div');
                galleryItem.classList.add('gallery-item');

                galleryItem.innerHTML = `
                    <img src="${smiski.svg}" alt="${smiski.alt || smiski.name}">
                    <div class="smiski-info">
                        <h3>${smiski.name}</h3>
                        <p>${smiski.statement}</p>
                    </div>
                `;

                gallery.appendChild(galleryItem);
            });

    })
    .catch(error => console.error('Error loading Smiski data:', error));






gsap.registerPlugin(ScrollTrigger);

const zoom = gsap.timeline({
    scrollTrigger: {
        trigger: ".first",
        start: "top top",
        end: "+=350%",
        scrub: 1,
        pin: true
    }
});

zoom
    .to(".hero-content", {
        scale: 20,
        transformOrigin: "50% 35%",
        ease: "none"
    })

    .to(".splitview, .whole", {
        opacity: 0,
        ease: "none"
    }, 0);


// gsap.from(".secondPage h1, .secondPage p", {
//     opacity: 0,
//     duration: 1,
//     stagger: 0.3,
//     ease: "power1.out",
//     scrollTrigger: {
//         trigger: ".secondPage",
//         start: "top 10%",
//         toggleActions: "play none none reverse"
//     }
// });

gsap.from(".secondPage h1, .secondPage p", {
    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.3,
    ease: "power1.out",
    scrollTrigger: {
        trigger: ".secondPage",
        start: "top 80%",
        end: "top 30%",
        scrub: 1
    }
});

const gallery = document.querySelector(".gallery-track");

if (gallery) {

    gsap.to(gallery, {
        x: () => -(gallery.scrollWidth - window.innerWidth),
        ease: "none",

        scrollTrigger: {
            trigger: ".smiski-gallery",
            start: "top top",
            end: () => "+=" + (gallery.scrollWidth - window.innerWidth),
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true
        }
    });

}




gsap.registerPlugin(ScrollTrigger);

const image = document.querySelector(".zoom-image");

const zoomLevel = 3;


function focusOn(xRatio, yRatio) {
    return {
        scale: zoomLevel,

        x: () =>
            window.innerWidth / 2 -
            image.clientWidth * xRatio * zoomLevel,

        y: () =>
            window.innerHeight / 2 -
            image.clientHeight * yRatio * zoomLevel,

        transformOrigin: "0 0",
        ease: "none"
    };
}

let smiskiCards = {};

fetch('./smiskiData.json')
    .then(response => response.json())
    .then(data => {
        const groups = {
            left: ["Right: Capsule 1", "Right: Capsule 2", "Left: Santa Claus Smiski"],
            desk: [
                "Dancing Smiski",
                "Good Idea Smiski (broken)",
                "Daydreaming Smiski"
            ],
            right: [
                "Sunbathing Smiski",
                "Sitting Smiski strap",
                "Bridge Smiski strap",
                "Watering Plant Smiski Magnet"
            ]
        };

        Object.entries(groups).forEach(([area, names]) => {
            const card = document.querySelector(`#${area}-card .smiski-list`);

            const items = data.filter(item => names.includes(item.name));

            card.innerHTML = items.map(item => `
                <p>
                    <strong>${item.name}</strong><br>
                    ${item.statement}
                </p>
            `).join('');

            smiskiCards[area] = document.getElementById(`${area}-card`);
        });
    });

const roomZoom = gsap.timeline({
    scrollTrigger: {
        trigger: ".zoom-section",
        start: "top top",
        end: "+=3500",
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true
    }
});

// start left -> middle -> right -> > full screen again -> footer 
roomZoom.to(image, {
    ...focusOn(0.25, 0.345),
    duration: 3
});

// need to change the location maybe?? + duration here so it's not pale 
roomZoom.to("#left-card", {
    opacity: 1,
    duration: 5
});
roomZoom.to("#left-card", {
    opacity: 0,
    duration: 1
});


// come back to make it responsive for mobile eh 
roomZoom.to(image, {
    ...focusOn(0.49, 0.75),
    duration: 3
});

roomZoom.to(image, {
    ...focusOn(0.55, 0.75),
    duration: 3
});
roomZoom.to("#desk-card", {
    opacity: 1,
    duration: 1
});

roomZoom.to("#desk-card", {
    opacity: 0,
    duration: 5
});

// more right for mobile later 
roomZoom.to(image, {
    ...focusOn(0.60, 0.43),
    duration: 3
});

roomZoom.to(image, {
    ...focusOn(0.65, 0.35),
    duration: 3
});


roomZoom.to("#right-card", {
    opacity: 1,
    duration: 0.5
});


roomZoom.to("#right-card", {
    opacity: 0,
    duration: 5
});

roomZoom.to(image, {
    scale: 1,
    x: 0,
    y: 0,
    duration: 3,
    ease: "none"
});


ScrollTrigger.refresh();
