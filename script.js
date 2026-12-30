const sounds = [
  {letter:"s", word:"/s/ as in sun", hint:"Stretch the sound gently: sssss."},
  {letter:"a", word:"/a/ as in apple", hint:"Open your mouth and say the short a sound."},
  {letter:"t", word:"/t/ as in tap", hint:"Make a short, crisp t sound."},
  {letter:"p", word:"/p/ as in pin", hint:"Push a little puff of air: p."},
  {letter:"i", word:"/i/ as in ink", hint:"Say the short i sound, as in ink."},
  {letter:"n", word:"/n/ as in net", hint:"Let the sound gently hum through your nose."}
];
let current = 0;
const letterEl = document.getElementById("soundLetter");
const wordEl = document.getElementById("soundWord");
const hintEl = document.getElementById("soundHint");
const countEl = document.getElementById("soundCount");
function showSound(){const s=sounds[current];letterEl.textContent=s.letter;wordEl.textContent=s.word;hintEl.textContent=s.hint;countEl.textContent=`${current+1} / ${sounds.length}`;}
function saySound(){const s=sounds[current];if("speechSynthesis" in window){window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(s.letter==="a"?"ah":s.letter);utterance.rate=.65;window.speechSynthesis.speak(utterance);}else{hintEl.textContent="Audio playback is not supported in this browser.";}}
document.getElementById("hearSound").addEventListener("click",saySound);
document.getElementById("prevSound").addEventListener("click",()=>{current=(current+sounds.length-1)%sounds.length;showSound();});
document.getElementById("nextSound").addEventListener("click",()=>{current=(current+1)%sounds.length;showSound();});
document.querySelectorAll("#choices button").forEach(button=>button.addEventListener("click",()=>{const feedback=document.getElementById("quizFeedback");feedback.textContent=button.dataset.answer==="yes"?"Great job! Sun begins with /s/. ⭐":"Try again! Listen for the /s/ sound at the beginning.";feedback.style.color=button.dataset.answer==="yes"?"#24845e":"#b46a38";}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
showSound();
