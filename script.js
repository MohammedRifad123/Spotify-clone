console.log("Welcome to Spotify");

// VARIABLES
let songIndex = 0;
let audioElement = new Audio('Song-1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myprogressBar = document.getElementById('myprogressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName'); 
let songItems = Array.from(document.getElementsByClassName('songItem'));
let next = document.getElementById('next');
let previous = document.getElementById('previous');

let songs = [
    { songName: "Deewani Mastani", filepath: "Song-1.mp3", coverpath: "image/Cover-1.png" },
    { songName: "Neela Nilave", filepath: "Song-2.mp3", coverpath: "image/Cover-2.png" },
    { songName: "Bekhayali", filepath: "Song-3.mp3", coverpath: "image/Cover--3.png" },
    { songName: "Vaathilil", filepath: "Song-4.mp3", coverpath: "image/Cover--4.png" },
    { songName: "Tum Hi Ho", filepath: "Song-5.mp3", coverpath: "image/Cover--5.png" },
    { songName: "Samjhawan", filepath: "Song-6.mp3", coverpath: "image/Cover--6.png" },
    { songName: "Makhmali Lofi", filepath: "Song-7.mp3", coverpath: "image/Cover--7.png" },
    { songName: "Jugg", filepath: "Song-8.mp3", coverpath: "image/Cover--8.png" },
    { songName: "Flying Dreams", filepath: "Song-9.mp3", coverpath: "image/Cover--9.png" },
    { songName: "You Never Can Tell", filepath: "Song-10.mp3", coverpath: "image/Cover--10.png" }
];

// LOAD SONG LIST
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverpath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// MASTER PLAY
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        if (gif) gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        if (gif) gif.style.opacity = 0;
    }
});

// SONG ITEM PLAY
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((el) => {
        el.classList.remove('fa-pause-circle');
        el.classList.add('fa-play-circle');
    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        masterSongName.innerText = songs[songIndex].songName;
        songIndex = parseInt(e.target.id);

        audioElement.src = songs[songIndex].filepath;
        audioElement.currentTime = 0;
        audioElement.play();

        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');

        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        if (gif) gif.style.opacity = 1;
    });
});

gif.classList.add('active');   // when playing
gif.classList.remove('active'); // when paused


// NEXT BUTTON
next.addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex++;
    }

    audioElement.src = songs[songIndex].filepath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
});

// PREVIOUS BUTTON
previous.addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex--;
    }

    audioElement.src = songs[songIndex].filepath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
});

// PROGRESS BAR
audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        myprogressBar.value = (audioElement.currentTime / audioElement.duration) * 100;
    }
});

myprogressBar.addEventListener('change', () => {
    audioElement.currentTime = (myprogressBar.value * audioElement.duration) / 100;
});
