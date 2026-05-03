const audio = document.getElementById("romanticMusic");

if (localStorage.getItem("musicPlaying") === "true") {
  audio.currentTime = localStorage.getItem("musicTime") || 0;

  audio.volume = 0;
  audio.play();

  // fade in lagi
  let vol = 0;
  const interval = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      audio.volume = vol;
    } else {
      clearInterval(interval);
    }
  }, 100);
}


onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};