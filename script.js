const rain=document.querySelector(".rain");

for(let i=0;i<250;i++){

const drop=document.createElement("span");

drop.style.left=Math.random()*100+"vw";

drop.style.animationDuration=(0.4+Math.random()*0.8)+"s";

drop.style.animationDelay=Math.random()*5+"s";

drop.style.height=(20+Math.random()*80)+"px";

rain.appendChild(drop);

}