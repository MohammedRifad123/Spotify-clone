// ===============================
// 🎵 Spotify Clone - Main Script
// ===============================

// Wait until DOM fully loads
document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Spotify Clone");

    // -------------------------------
    // Initialize Variables
    // -------------------------------
    let songIndex = 0;
    let audioElement = new Audio();
    let masterPlay = document.getElementById('masterPlay');
    let myProgressBar = document.getElementById('myprogressBar');
    let masterSongName = document.getElementById('masterSongName');
    let songItemPlays = document.getElementsByClassName('songItemPlay');

    // -------------------------------
    // Songs Database
    // -------------------------------
    const songs = [
        {songName: "Deewani Mastani", filePath: "songs/Song-1.mp3"},
        {songName: "Neela Nilave", filePath: "songs/Song-2.mp3"},
        {songName: "Bekhayali", filePath: "songs/Song-3.mp3"},
        {songName: "Vaathilil Aa Vaathilil", filePath: "songs/Song-4.mp3"},
        {songName: "Tum Hi Ho", filePath: "songs/Song-5.mp3"},
        {songName: "Samjhawan", filePath: "songs/Song-6.mp3"},
        {songName: "Karnishe Alta", filePath: "songs/Song-7.mp3"},
        {songName: "Jugg", filePath: "songs/8.mp3"},
        {songName: "Flying Dreams", filePath: "songs/Song-9.mp3"},
        {songName: "You Never Can Tell", filePath: "songs/Song-10.mp3"}
    ];

    // Load First Song
    audioElement.src = songs[0].filePath;
    masterSongName.innerText = songs[0].songName;

    // -------------------------------
    masterPlay.addEventListener('click', () => {

    if (audioElement.paused) {

        // ▶️ PLAY STATE
        audioElement.play();

        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');

    } else {

        // ⏸️ PAUSE STATE
        audioElement.pause();

        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
    }

});
  audioElement.addEventListener('ended', () => {
    masterPlay.classList.remove('fa-pause');
    masterPlay.classList.add('fa-play');
});

    // Seek Song
    myProgressBar.addEventListener('input', () => {
        audioElement.currentTime = (myProgressBar.value / 100) * audioElement.duration;
    });

    // -------------------------------
    // Next Button
    // -------------------------------
    document.getElementById('next').addEventListener('click', () => {

        songIndex = (songIndex + 1) % songs.length;
        playSong(songIndex);

    });

    // -------------------------------
    // Previous Button
    // -------------------------------
    document.getElementById('previous').addEventListener('click', () => {

        songIndex = (songIndex - 1 + songs.length) % songs.length;
        playSong(songIndex);

    });

    // -------------------------------
    // Play Specific Song From List
    // -------------------------------
    Array.from(songItemPlays).forEach((element) => {

        element.addEventListener('click', (e) => {

            songIndex = parseInt(e.target.id);
            playSong(songIndex);

        });

    });

    // -------------------------------
function playSong(index) {

    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    // Always show PAUSE icon when song is playing
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
}

});