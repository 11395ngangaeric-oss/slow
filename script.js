const scenes = [
  {title:"The Day I Met Wanjis", text:"Some beautiful stories begin when we least expect them. This is the story of Eric and Wanjis — a story that became special from one unforgettable day."},
  {title:"Mbagathi Hospital", text:"On July 27, Wanjis came to Mbagathi Hospital. Eric was there too. Two people crossed paths, and Eric found himself falling for her."},
  {title:"A Feeling That Grew", text:"At first, it was just a meeting. Then came conversations, smiles and moments that made Eric look forward to seeing Wanjis again."},
  {title:"Mutura Moments", text:"One of our sweet memories is eating mutura together. Simple moments became beautiful memories because we shared them."},
  {title:"Breakfast Time", text:"Around 10 AM and 11 AM, breakfast could turn into a special moment. Those little routines became part of our story."},
  {title:"The Chef I Love", text:"Wanjis, you are such a good cook! You came to my house and prepared pilau and chapati. The food was delicious, but having you there made it even more special."},
  {title:"Five Months of Us", text:"From July 27 to December 27 — five months of memories, laughter, food and affection. Thank you for being part of my life, Wanjis."},
  {title:"My Question for You", text:"Every love story is made of little moments. I look forward to making many more with you. I love you, Wanjis. ❤️"}
];
const title=document.getElementById("sceneTitle"), text=document.getElementById("sceneText");
const number=document.getElementById("sceneNumber"), fill=document.getElementById("progressFill");
const next=document.getElementById("nextBtn"), back=document.getElementById("backBtn");
const ending=document.getElementById("endingChoices"), answerText=document.getElementById("answerText");
const bg=document.getElementById("backgroundMusic"), special=document.getElementById("specialSong");
const soundBtn=document.getElementById("soundBtn");
let index=0, soundEnabled=true, started=false, typingTimer=null;

function typeText(message){
  clearInterval(typingTimer); text.textContent=""; let i=0;
  typingTimer=setInterval(()=>{text.textContent+=message.charAt(i);i++;if(i>=message.length)clearInterval(typingTimer)},28);
}
function showScene(){
  const scene=scenes[index]; number.textContent=`CHAPTER ${index+1} OF ${scenes.length}`;
  title.textContent=scene.title; typeText(scene.text);
  fill.style.width=((index+1)/scenes.length*100)+"%";
  back.disabled=index===0; back.style.opacity=index===0?".4":"1";
  ending.classList.toggle("hidden",index!==scenes.length-1);
  next.textContent=index===scenes.length-1?"Replay our story ↻":"Next chapter →";
  if(index===6 && soundEnabled && started){bg.pause();special.currentTime=0;special.play().catch(()=>{});}
  else if(index!==6 && !special.paused){special.pause();special.currentTime=0;if(soundEnabled&&started)bg.play().catch(()=>{});}
}
function startMusic(){if(started)return;started=true;if(soundEnabled)bg.play().catch(()=>{});}
next.addEventListener("click",()=>{startMusic();if(index<scenes.length-1)index++;else{index=0;special.pause();special.currentTime=0;}showScene();});
back.addEventListener("click",()=>{if(index>0)index--;showScene();});
soundBtn.addEventListener("click",()=>{soundEnabled=!soundEnabled;bg.muted=!soundEnabled;special.muted=!soundEnabled;soundBtn.textContent=soundEnabled?"♫ Sound: On":"♫ Sound: Off";if(soundEnabled&&started){(index===6?special:bg).play().catch(()=>{});}else{bg.pause();special.pause();}});
document.querySelectorAll(".answer").forEach(button=>button.addEventListener("click",()=>{answerText.textContent=button.textContent+" I can't wait for more memories with you! ❤️";}));
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")next.click();if(e.key==="ArrowLeft")back.click();});
showScene();