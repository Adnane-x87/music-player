const audio = document.getElementById('audio');
    const playBtn = document.getElementById('play');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const progress = document.querySelector('.progress');
    const progressContainer = document.querySelector('.progress-container');
    const title = document.getElementById('title');
    const image = document.querySelector('.image-container img');

    const songs = [
      {
        title: 'Obligación',
        src: './audios/Obligación.mp3',
        img: './images/Obligación.png',
      },
      {
        title: 'Shape of you',
        src: './audios/Shape_Of_You.mp3',
        img: './images/Shape_Of_You.png',
      },
      {
        title: 'RAZONES',
        src: './audios/RAZONES.mp3',
        img: './images/RAZONES.jpg',
      },
    ];

    let songIndex = 0;

    function loadSong(song) {
      title.innerText = song.title;
      audio.src = song.src;
      image.src = song.img;
    }

    loadSong(songs[songIndex]);

    function playSong() {
      audio.play();
      playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      image.style.animationPlayState = 'running';
    }

    function pauseSong() {
      audio.pause();
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      image.style.animationPlayState = 'paused';
    }

    playBtn.addEventListener('click', () => {
      const isPlaying = audio.paused ? false : true;
      if (isPlaying) {
        pauseSong();
      } else {
        playSong();
      }
    });

    prevBtn.addEventListener('click', () => {
      songIndex--;
      if (songIndex < 0) {
        songIndex = songs.length - 1;
      }
      loadSong(songs[songIndex]);
      playSong();
    });

    nextBtn.addEventListener('click', () => {
      songIndex++;
      if (songIndex > songs.length - 1) {
        songIndex = 0;
      }
      loadSong(songs[songIndex]);
      playSong();
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${progressPercent}%`;
      }
    });

    progressContainer.addEventListener('click', (e) => {
      const width = progressContainer.clientWidth;
      const clickX = e.offsetX;
      const duration = audio.duration;

      audio.currentTime = (clickX / width) * duration;
    });

    audio.addEventListener('ended', () => {
      nextBtn.click();
    });