// Animate the green box
gsap.fromTo(
  "#green-box",
  {
    x: 0,
    rotation: 0,
    borderRadius: "100%"
  },
  {
    x: 250,
    repeat: -1,
    yoyo: true,
    borderRadius: "0%",
    duration: 0.5,
    ease: "smooth"
  }
);

gsap.to('#red-box', 
    {
        x: 250,
        repeat: -1,
        yoyo: false,
        ease: "power1.inOut",
        duration: 0.5,
    }
);

gsap.from('#blue-box', 
    {
        x: 250,
        repeat: -1,
        yoyo: false,
        ease: "power1.inOut",
        duration: 0.5,
    }
);

const purpleTimeline = gsap.timeline({
    repeat: -1, repeatDelay: 1, yoyo: true
});

purpleTimeline.to('#purple-box', {
    x: 250,
    rotation: 360,
    borderRadius: '100%',
    duration: 2,
    ease: 'back.inOut'
})
purpleTimeline.to('#purple-box', {
    x: 500,
    scale: 5,
    borderRadius: '0%',
    duration: 2,
    ease: 'power1.inOut'
});
purpleTimeline.to('#purple-box', {
    x: 550,
    y: 100,
    scale: 1,
    borderRadius: '100%',
    duration: 1,
    ease: 'bounce'
});

function toggleTimeline(){
    if (purpleTimeline.paused()){
        purpleTimeline.play();
    } else {
        purpleTimeline.pause();
    }
}

gsap.to('.stagger-box', {
    y: 250,
    rotation: 360,
    borderRadius: '100%',
    duration: 1,
    repeat: -1,
    yoyo: true,
    color: 'red',
    backgroundColor: "black",
    stagger: {
        amount: 1,
        grid: [2, 3],
        ease: 'circ.inOut',
        //axis: 'y',
        //from: 'center',
    }
})

gsap.registerPlugin(ScrollTrigger);
const scrollRef = document.getElementById('color-box');
const children = scrollRef.children;

gsap.to(children, {
    opacity: 0,
    x: 250,
    stagger: 1,
    rotation: 360,
    scrollTrigger: {
        trigger: scrollRef,
        start: "bottom bottom",
        end: "top 50%",
        markers: true,
        scrub: true,
    },
    ease: 'power1,inOut'
});

gsap.to('#text h1', {
    opacity: 1,
    repeat: -1,
    duration: 2,
    ease: "power1.inOut",
    y: 0,
});

gsap.to('#text2 h1', {
    opacity: 1,
    duration: 2,
    ease: "power1.inOut",
    y: 0,
    scrollTrigger: {
        trigger: '#text2',
        start: "bottom bottom",
        end: "top 80%",
        markers: true,
        scrub: true,
    }
})

