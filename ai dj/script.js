const songs = {
  happy: "songs/happy.mp3",
  sad: "songs/sad.mp3",
  love: "songs/love.mp3",
  energetic: "songs/energetic.mp3"
};

const playBtn = document.getElementById("playBtn");
const voiceBtn = document.getElementById("voiceBtn");
const audioPlayer = document.getElementById("audioPlayer");
const status = document.getElementById("status");

playBtn.addEventListener("click", () => {
  const mood = document.getElementById("moodInput").value.toLowerCase();
  if (songs[mood]) {
    audioPlayer.src = songs[mood];
    audioPlayer.play();
    status.textContent = `Now playing a ${mood} track 🎵`;
  } else {
    status.textContent = `No track found for mood: ${mood}`;
    audioPlayer.src = "";
  }
});

// Optional: Voice command feature using Web Speech API
voiceBtn.addEventListener("click", () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = function (event) {
    const voiceMood = event.results[0][0].transcript.toLowerCase();
    document.getElementById("moodInput").value = voiceMood;

    if (songs[voiceMood]) {
      audioPlayer.src = songs[voiceMood];
      audioPlayer.play();
      status.textContent = `Now playing a ${voiceMood} track 🎵`;
    } else {
      status.textContent = `No track found for mood: ${voiceMood}`;
      audioPlayer.src = "";
    }
  };
});




  
