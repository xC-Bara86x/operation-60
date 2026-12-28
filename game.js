const MISSIONS = [
 {id:1,room:"WOHNZIMMER",title:"Akte Reality-TV",icon:"📺",intro:"Agentin, dein jahrelanger Fernsehkonsum wird jetzt dienstlich ausgewertet. Ordne die Sendungen richtig zu.",type:"multi",questions:[
  {q:"Welche Sendung handelt vom Familienleben auf einer Farm?",opts:["Unsere kleine Farm","The Walking Dead","Alte Talkshows"],a:0},
  {q:"Wo geht es um Zombies und ums Überleben?",opts:["Unsere kleine Farm","The Walking Dead","Alte Talkshows"],a:1},
  {q:"Wo streiten Menschen vor laufenden Kameras?",opts:["Unsere kleine Farm","The Walking Dead","Alte Talkshows"],a:2}
 ],success:"Beeindruckend! Deine Trash-TV-Kenntnisse sind erschreckend gut. Agent Siggi behauptet übrigens, er hätte alle Folgen mitgeschaut. Die Ermittler zweifeln daran.",clue:"Dein nächster Einsatzort ist dort, wo Zutaten zu Mahlzeiten werden. Suche in der Küche nach dem nächsten QR-Code."},
 {id:2,room:"KÜCHE",title:"Masterchef 60+",icon:"🍳",intro:"Es wird heiß, Agentin! Beweise, dass du nicht nur die Küche im Griff hast, sondern auch die Nerven.",type:"multi",questions:[
  {q:"Aus Nudeln, Tomaten, Käse und Sahne kann man zum Beispiel machen …",opts:["Nudelauflauf","Pferdekuchen","Zombiesuppe"],a:0},
  {q:"Drei Töpfe stehen auf dem Herd. Einer ist perfekt, zwei sind misslungen. Wie viele gute Töpfe bleiben?",opts:["Einer","Zwei","Drei"],a:0},
  {q:"Agent Siggi fragt zum fünften Mal: „Wann gibt es Essen?“ Was ist die passende Antwort?",opts:["Frag die Wand, die weiß es vielleicht.","Ich habe noch gar nicht angefangen.","Heute kochst du."],a:0}
 ],success:"Küchenprüfung bestanden! Agent Siggi wurde vorsorglich aus der Nähe des Kühlschranks entfernt.",clue:"Die nächste Spur führt zu einem Ort, an dem dir jeden Morgen jemand entgegenblickt – und zwar du selbst. Suche im Badezimmer."},
 {id:3,room:"BADEZIMMER",title:"Der Spiegel der Wahrheit",icon:"🪞",intro:"Ein Spiegel kann nicht lügen. Angeblich. Löse das Rätsel und beweise deinen Scharfsinn.",type:"text",question:"Ich zeige dir dein Gesicht, habe aber selbst keines. Ich sage nichts und verrate doch, ob du lächelst. Was bin ich?",answer:["spiegel"],placeholder:"Deine Antwort …",success:"Richtig! Der Spiegel bestätigt: eine Agentin mit Weitblick. Agent Siggi sollte sich vielleicht auch öfter beraten lassen.",clue:"Jetzt geht es auf die Weide! Suche den nächsten QR-Code dort, wo du deinen Kopf zur Ruhe legst."},
 {id:4,room:"SCHLAFZIMMER",title:"Pferdegeflüster",icon:"🐴",intro:"Ein tierischer Informant hat drei Fragen hinterlassen. Nur echte Pferdekennerinnen kommen weiter.",type:"multi",questions:[
  {q:"Wie nennt man ein weibliches Pferd?",opts:["Stute","Hengst","Fohlen"],a:0},
  {q:"Wie nennt man ein junges Pferd?",opts:["Fohlen","Esel","Widder"],a:0},
  {q:"Was trägt ein Reiter normalerweise auf dem Pferderücken?",opts:["Sattel","Fernseher","Bratpfanne"],a:0}
 ],success:"Pferdeprüfung bestanden! Das Pferd wiehert anerkennend. Agent Siggi hätte vermutlich „Pony“ angekreuzt.",clue:"Die nächste Spur verlangt eine ruhige Hand und ein gutes Auge. Suche im Flur nach dem Bowling-Hinweis."},
 {id:5,room:"FLUR",title:"Strike oder Katastrophe?",icon:"🎳",intro:"Zeit für Bowling-Wissen! Hier zählt Präzision – nicht die Ausrede, dass die Bahn schief war.",type:"multi",questions:[
  {q:"Wie viele Pins stehen zu Beginn eines normalen Bowlingwurfs?",opts:["8","10","12"],a:1},
  {q:"Wie heißt es, wenn du alle zehn Pins mit dem ersten Wurf umwirfst?",opts:["Spare","Strike","Fehlwurf"],a:1},
  {q:"Beim ersten Wurf fallen 7 Pins, beim zweiten die restlichen 3. Wie heißt das?",opts:["Spare","Strike","Game Over"],a:0}
 ],success:"STRIKE! Die Bowling-Akte ist sauber. Agent Siggi hat sich beim letzten Spiel angeblich nur wegen der Schuhe geschlagen gegeben.",clue:"Es wird gruselig. Suche den nächsten QR-Code wieder im Wohnzimmer – dort, wo die Fernbedienungen wohnen."},
 {id:6,room:"WOHNZIMMER",title:"Zombie-Alarm",icon:"🧟",intro:"Die Zombie-Apokalypse ist ausgebrochen. Du darfst nur eine Begleitung und einen Gegenstand auswählen.",type:"multi",questions:[
  {q:"Wen nimmst du als Begleitung mit?",opts:["Deinen Hund","Einen streitlustigen Zombie","Agent Siggi beim Möbelaufbau"],a:0},
  {q:"Welcher Gegenstand ist in einer Zombie-Apokalypse am nützlichsten?",opts:["Eine volle Wasserflasche","Ein Kissen mit Pailletten","Die Fernsehzeitung von 2004"],a:0}
 ],success:"Du hast überlebt! Agent Siggi wurde als Köder vorgeschlagen. Die Einsatzleitung prüft noch, ob das als Familienhumor durchgeht.",clue:"Ein tierischer Informant wartet. Suche den nächsten QR-Code dort, wo Hundefutter oder Leckerlis aufbewahrt werden."},
 {id:7,room:"KÜCHE",title:"Die tierische Spur",icon:"🐶",intro:"Der vierbeinige Informant hat eine Nachricht hinterlassen. Löse die Rätsel, um den letzten Tresorzugang zu erhalten.",type:"multi",questions:[
  {q:"Ich habe vier Beine, laufe aber nicht. Du stellst Dinge auf mich und isst manchmal daran. Was bin ich?",opts:["Tisch","Hund","Sattel"],a:0},
  {q:"Was ist bei einem Hund häufig ein Zeichen von Freude?",opts:["Schwanzwedeln","Steuererklärung","Geschirrspülen"],a:0},
  {q:"Welcher Sinn ist bei Hunden besonders ausgeprägt?",opts:["Geruchssinn","Sehsinn bei Dunkelheit wie eine Katze","Geschmack für Mathe"],a:0}
 ],success:"Tierische Spur erfolgreich verfolgt! Der Informant erhält eine Belohnung. Agent Siggi bekommt vorerst nur einen skeptischen Blick.",clue:"Letzte Mission! Kehre in die Kommandozentrale zurück. Der finale QR-Code wartet im Wohnzimmer."},
 
{id:8,room:"WOHNZIMMER",title:"Der letzte Tresor",icon:"🔐",intro:"Du hast sieben Missionen bestanden. Doch der letzte Tresor verlangt dein ganzes Wissen aus den bisherigen Einsätzen. Vier Hinweise führen dich zum geheimen Zahlencode.",type:"text",question:"Die letzte Sicherheitsstufe ist aktiviert!\n\n1. Wie viele Buchstaben hat das Lösungswort der Spiegel-Mission?\n2. Bilde die Quersumme der Anzahl aller Bowling-Pins.\n3. Wie viele Beine hat ein Pferd?\n4. Wie viele Beine hat ein Hund?\n\nSetze die vier Ergebnisse in der richtigen Reihenfolge zusammen. Nur dann öffnet sich der Tresor!",answer:["7144"],placeholder:"Vierstelligen Tresorcode eingeben …",success:"ZUGRIFF GEWÄHRT! Der Tresor öffnet sich. Agentin 60, du hast die gesamte Operation erfolgreich abgeschlossen!",clue:""}

];

const TOKENS = ["OP60-01-REALITY-7KQ","OP60-02-KOCHEN-4PX","OP60-03-SPIEGEL-9LM","OP60-04-PFERD-2RT","OP60-05-BOWLING-8CN","OP60-06-ZOMBIE-5VA","OP60-07-HUND-3JD","OP60-08-TRESOR-6BW"];
const STORAGE="operation60_v1";
let state=loadState(), currentMission=null, scanner=null, soundOn=false;

function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE))||{completed:[],unlocked:0}}catch(e){return{completed:[],unlocked:0}}}
function saveState(){localStorage.setItem(STORAGE,JSON.stringify(state));updateProgress()}
function updateProgress(){
 const n=state.completed.length, pct=n/8*100;
 document.getElementById("homeProgress").style.width=pct+"%";
 document.getElementById("homeProgressText").textContent=`${n} von 8 Missionen abgeschlossen`;
 document.getElementById("continueBtn").hidden=true;
 document.getElementById("startBtn").textContent=n||state.unlocked?"WEITERSPIELEN →":"MISSION STARTEN →";
}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));document.getElementById(id).classList.add("active");window.scrollTo(0,0)}
function start(){
 const sound=document.getElementById("agentStartSound");
 if(sound){
  sound.currentTime=0;
  sound.play().catch(()=>{});
 }
 show("scanner");
 startScanner();
}
function stopScanner(){
 if(scanner){
  const oldScanner=scanner;
  scanner=null;
  try{
   if(oldScanner.isScanning){
    oldScanner.stop().then(()=>oldScanner.clear()).catch(()=>{});
   }else{
    oldScanner.clear().catch(()=>{});
   }
  }catch(e){}
 }
}function startScanner(){
 const msg=document.getElementById("scanMessage");
 if(!window.Html5Qrcode){msg.textContent="QR-Scanner konnte nicht geladen werden. Bitte Internetverbindung prüfen oder Code manuell eingeben.";return}
 scanner=new Html5Qrcode("reader");
 scanner.start({facingMode:"environment"},{fps:10,qrbox:{width:230,height:230}},decoded=>{
   stopScanner();handleCode(decoded.trim());
 },err=>{}).catch(err=>{msg.textContent="Kamera nicht verfügbar. Bitte Kamerazugriff erlauben oder Code manuell eingeben."});
}
function handleCode(code){
 const idx=TOKENS.indexOf(code);
 if(idx<0){alert("Dieser QR-Code gehört nicht zu OPERATION 60. Suche den richtigen Hinweis!");show("scanner");startScanner();return}
 if(idx>state.unlocked){alert("Diese Station ist noch gesperrt. Löse zuerst die vorherige Mission!");show("scanner");startScanner();return}
 if(state.completed.includes(idx+1)){alert("Diese Mission hast du bereits bestanden. Suche den nächsten QR-Code.");if(idx<7){show("scanner");startScanner()}else show("final");return}
 openMission(idx);
}
function openMission(idx){
 currentMission=idx;const m=MISSIONS[idx];show("mission");
 document.getElementById("missionNumber").textContent=`MISSION ${String(m.id).padStart(2,"0")}`;
 document.getElementById("missionProgress").style.width=(state.completed.length/8*100)+"%";
 document.getElementById("missionIcon").textContent=m.icon;
 document.getElementById("missionRoom").textContent=m.room;
 document.getElementById("missionTitle").textContent=m.title;
 document.getElementById("missionIntro").textContent=m.intro;
 document.getElementById("missionFeedback").textContent="";
 document.getElementById("nextBtn").hidden=true;document.getElementById("scanNextBtn").hidden=true;document.getElementById("checkBtn").hidden=false;
 const c=document.getElementById("missionContent");c.innerHTML="";
 if(m.type==="multi"){
   m.questions.forEach((q,qi)=>{
    const block=document.createElement("div");block.className="qblock";
    const h=document.createElement("h3");h.textContent=`${qi+1}. ${q.q}`;block.appendChild(h);
    q.opts.forEach((opt,oi)=>{
     const label=document.createElement("label");label.className="option";
     const input=document.createElement("input");input.type="radio";input.name=`q${qi}`;input.value=oi;
     const span=document.createElement("span");span.textContent=opt;label.append(input,span);block.appendChild(label);
    });
    c.appendChild(block);
   });
 }else{
   const h=document.createElement("h3");h.textContent=m.question;c.appendChild(h);
   const input=document.createElement("input");input.className="answer-input";input.id="freeAnswer";input.placeholder=m.placeholder||"Antwort eingeben";c.appendChild(input);
 }
}

function checkAnswer(){
 const m=MISSIONS[currentMission];
 let good=true;

 if(m.type==="multi"){
  m.questions.forEach((q,qi)=>{
   const selected=document.querySelector(`input[name="q${qi}"]:checked`);
   if(!selected||Number(selected.value)!==q.a)good=false;
  });
 }else{
  const v=(document.getElementById("freeAnswer").value||"")
   .toLowerCase().trim().replace(/[.!?]/g,"");
  good=m.answer.includes(v);
 }

 const fb=document.getElementById("missionFeedback");

 if(!good){
  const wrongSound=document.getElementById("wrongAnswerSound");
  if(wrongSound){
    wrongSound.currentTime=0;
    wrongSound.play().catch(()=>{});
  }

  fb.className="message incorrect";
  fb.textContent="Noch nicht ganz, Agentin! Prüfe deine Antworten und versuche es erneut. Die Einsatzleitung glaubt an dich.";
  return;
}
 const successSound=document.getElementById("missionSuccessSound");
const nextSound=document.getElementById("nextMissionSound");

if(successSound){
 successSound.onended=()=>{
  if(m.id!==8 && nextSound){
   nextSound.currentTime=0;
   nextSound.play().catch(()=>{});
  }
 };
 successSound.currentTime=0;
 successSound.play().catch(()=>{});
}else if(m.id!==8 && nextSound){
 nextSound.currentTime=0;
 nextSound.play().catch(()=>{});
}
  

 fb.className="message correct";
 fb.textContent="✓ "+m.success;

 if(!state.completed.includes(m.id))state.completed.push(m.id);
 state.unlocked=Math.max(state.unlocked,m.id);
 saveState();

 document.getElementById("checkBtn").hidden=true;

 if(m.id===8){
  document.getElementById("nextBtn").hidden=false;
  document.getElementById("nextBtn").textContent="TRESOR ÖFFNEN →";
  return;
 }

 const clue=document.createElement("p");
 clue.innerHTML="<strong>NÄCHSTER EINSATZ:</strong><br>"+m.clue;
 document.getElementById("missionContent").appendChild(clue);
 document.getElementById("scanNextBtn").hidden=false;
}


 
function nextAction(){
 if(currentMission===7){
  show("final");

  const finalSound=document.getElementById("finalSuccessSound");
  if(finalSound){
   finalSound.currentTime=0;
   finalSound.play().catch(()=>{});
  }

  return;
 }

 show("scanner");
 startScanner();
}
function buildAdmin(){
 const grid=document.getElementById("qrGrid");grid.innerHTML="";
 MISSIONS.forEach((m,i)=>{
  const item=document.createElement("div");item.className="qr-item";
  item.innerHTML=`<h3>QR-CODE ${String(i+1).padStart(2,"0")}</h3><p>${m.room} · ${m.title}</p><div class="qr-box" id="qr${i}"></div><p>OPERATION 60 · NUR FÜR DIESE STATION</p>`;
  grid.appendChild(item);
  if(window.QRCode)new QRCode(document.getElementById(`qr${i}`),{text:TOKENS[i],width:128,height:128,colorDark:"#111111",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
 });
}
function openAdmin(){document.getElementById("pinDialog").showModal()}
function resetGame(){if(confirm("Wirklich den gesamten Spielfortschritt auf diesem Gerät löschen?")){state={completed:[],unlocked:0};saveState();alert("Spielstand zurückgesetzt.");show("home")}}
document.getElementById("startBtn").addEventListener("click",start);
document.getElementById("continueBtn").addEventListener("click",start);
document.getElementById("backHomeBtn").addEventListener("click",()=>{stopScanner();show("home")});
document.getElementById("checkBtn").addEventListener("click",checkAnswer);
document.getElementById("scanNextBtn").addEventListener("click",nextAction);
document.getElementById("nextBtn").addEventListener("click",()=>show("final"));
document.getElementById("finishBtn").addEventListener("click",()=>{alert("OPERATION 60 erfolgreich abgeschlossen. Herzlichen Glückwunsch zum 60. Geburtstag Mutti <3!");show("home")});
document.getElementById("manualBtn").addEventListener("click",()=>document.getElementById("codeDialog").showModal());
document.getElementById("submitManual").addEventListener("click",()=>{const v=document.getElementById("manualCode").value.trim();document.getElementById("codeDialog").close();stopScanner();handleCode(v)});
document.getElementById("adminAccess").addEventListener("click",openAdmin);
document.getElementById("submitPin").addEventListener("click",()=>{if(document.getElementById("adminPin").value==="6040"){document.getElementById("pinDialog").close();show("admin");buildAdmin()}else alert("Falsche PIN. Zugriff verweigert.")});
document.getElementById("closeAdminBtn").addEventListener("click",()=>show("home"));
document.getElementById("resetBtn").addEventListener("click",resetGame);
document.getElementById("printBtn").addEventListener("click",()=>window.print());
updateProgress();
