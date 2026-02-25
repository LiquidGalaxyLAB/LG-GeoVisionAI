const oceanSound = new Audio('./assets/ocean.mp3');
const fireSound = new Audio('./assets/fire.mp3');

oceanSound.loop = true;
fireSound.loop = true;
oceanSound.volume = 0.25;
fireSound.volume = 0.25;

function stopAllSounds() {
  oceanSound.pause();
  fireSound.pause();
  oceanSound.currentTime = 0;
  fireSound.currentTime = 0;
}

function playSoundscapeBasedOnText(text) {
  stopAllSounds();

  const lower = text.toLowerCase();
  let soundToPlay = null;

  if (lower.includes("ocean") || lower.includes("sea") || lower.includes("wave") || lower.includes("beach") || lower.includes("coast") || lower.includes("island") || lower.includes("tsunami") || lower.includes("flood") || lower.includes("water")) {
    soundToPlay = oceanSound;
  } else if (lower.includes("fire") || lower.includes("burning") || lower.includes("flame") || lower.includes("campfire") || lower.includes("wildfire")) {
    soundToPlay = fireSound;
  }

  if (soundToPlay) {
    soundToPlay.play().then(() => {
      console.log("Sound started");
    }).catch(err => {
      console.error("Play error:", err);
    });

    setTimeout(() => {
      soundToPlay.pause();
      soundToPlay.currentTime = 0;
      console.log("Sound stopped");
    }, 10000);
  }
}

export { oceanSound, fireSound, stopAllSounds, playSoundscapeBasedOnText };
