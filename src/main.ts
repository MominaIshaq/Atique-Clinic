import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("scroll-canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCounts = [
  { folder: "md1", count: 294 },
  { folder: "md2", count: 272 },
  { folder: "md3", count: 272 },
  { folder: "md4", count: 277 },
  { folder: "md5", count: 272 },
];

const totalFrames = frameCounts.reduce((acc, curr) => acc + curr.count, 0);
const images: HTMLImageElement[] = [];
let loadedImages = 0;

function pad(num: number, size: number): string {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
}

// Generate image paths based on the structure we discovered
const framePaths: string[] = [];
for (const group of frameCounts) {
  for (let i = 1; i <= group.count; i++) {
    framePaths.push(`/${group.folder}/ezgif-frame-${pad(i, 3)}.jpg`);
  }
}

// Create an object to track the current frame
const frameData = {
  frame: 0
};

// Render function
function render() {
  if (images[frameData.frame]) {
    const img = images[frameData.frame];
    
    // Calculate aspect ratio to fit/cover canvas
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    ctx?.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  }
}

// Preload images
framePaths.forEach((path, index) => {
  const img = new Image();
  img.src = path;
  img.onload = () => {
    loadedImages++;
    if (loadedImages === 1) { // Render first frame as soon as it loads
      render();
    }
  };
  images[index] = img;
});

// Setup GSAP ScrollTrigger
gsap.to(frameData, {
  frame: totalFrames - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: ".scroll-content",
    start: "top top",
    end: "bottom bottom",
    scrub: 0.5
  },
  onUpdate: render
});

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});
