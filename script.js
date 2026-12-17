/// <reference types="jquery" />
const ads = [
  "assets/POOPcutad.mp4",
  "assets/POOPcutad1.mp4",
  "assets/sltcfrankleboeuf.mp4",
  "assets/adlaurentyaourtad.mp4"
]
const randomArticleLink =   
  "https://en.wikipedia.org/w/api.php" +
  "?action=query" +
  "&generator=random" +
  "&grnnamespace=0" +
  "&grnlimit=1" +
  "&prop=info" +
  "&inprop=url" +
  "&format=json" +
  "&origin=*";

const iframe = document.getElementById("WikiPage");
let history = []
let historyPos = -1

function init() {
  iframe.src = "assets/ScrollPrompt.GIF"
  //iframe.addEventListener("load", RemoveWikipediaStuffFromTheWikipediaPage) //i have failed to make this work (lowkey didnt try so hard)
}

async function RandomArticle() { //probably the worst possible way of doing that but idc
  const okBrutherimdone = await $.getJSON(randomArticleLink);
  
  const pages = Object.values(okBrutherimdone.query.pages)
  
  const article = pages[0]

  return article.fullurl
}
console.log(RandomArticle())

async function NextPage() { //probably the worst possible way of doing that but idc v2
  const YeahIAddedAdsToWikiTok = getRandomInt(1,11)
  if (YeahIAddedAdsToWikiTok == 1) {
    const randomadsougetannoyed = ads[getRandomInt(0,ads.length)]
    iframe.src = randomadsougetannoyed
    history.push(randomadsougetannoyed)
    historyPos = historyPos + 1    
  } else {
    if ( history[historyPos + 1] ) { //check if we already have an item in the history
      historyPos = historyPos + 1 
      iframe.src = history[historyPos]
    } else {
      try {
        const THElink = await RandomArticle()
        //if that doesnt work, ima crash out
        history.push(THElink)
        historyPos = historyPos + 1
        console.log("The history (istole it from google) : " + history) //yeah im da evil hacker 
        iframe.src = THElink 
      } catch(evilbaderror) {
        console.log("breh an error, AGAIN bro what am i doing for stoopid stuff")
        console.log("heres that bad error :" + evilbaderror.name + ", " + evilbaderror.message)
      }
    } 
  }
  
}

function PreviousPage() {  //why am i even writing comments, i "work" alone ??
  if (history[historyPos - 1]) {
    const PreviousPage = history[historyPos - 1]
    iframe.src = PreviousPage
    historyPos = historyPos - 1
  } else {
    alert("No") //No
  }
}

function RemoveWikipediaStuffFromTheWikipediaPage() { //that sounds kinda stoopid, i mean my username is "JojoMakesStoopidStuff"
  const pfffusefulluiisslop = iframe.contentWindow.document.getElementById("vector-main-menu-dropdown-checkbox") //i think even though its a good feature, i hate Same-Origin Policy
  pfffusefulluiisslop.remove() //also its "pff usefull uis slop" 
}

function CopyLinkToClipboard() { 
  if (history[historyPos] != null) {
    navigator.clipboard.writeText(history[historyPos]); 
    alert("Copied link to clipboard ! :) (" + history[historyPos] + ")")
  } else {
    alert("are you stoopid ?")
  }
}

function OpenWikipediaPage() {
  if (history[historyPos] != null) {
    window.open(history[historyPos])
  } else {
    alert("are you stoopid ?")
  }
}

function getRandomInt(min, max) {
  const plafondMinimum = Math.ceil(min);
  const plancherMaximum = Math.floor(max);
  return Math.floor(
    Math.random() * (plancherMaximum - plafondMinimum) + plafondMinimum,
  ); // Le maximum est exclusif et le minimum est inclusif
}

init()














//super secret comment






























//mega super secret comment








































//super mega super secret comment











































//ok now stop going down



































//bro just stop pls

































//you just pressed shift g, am i right ? 
