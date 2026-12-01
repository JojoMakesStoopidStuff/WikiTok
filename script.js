/// <reference types="jquery" />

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

async function RandomArticle() {
  const okBrutherimdone = await $.getJSON(randomArticleLink);
  
  const fekuJSthatsBSHOOOOOOWHATACRAZYRHYME = Object.values(okBrutherimdone.query.pages)
  
  const THEFUCKINGARTICLE = fekuJSthatsBSHOOOOOOWHATACRAZYRHYME[0]

  return THEFUCKINGARTICLE.fullurl
}
console.log(RandomArticle())

async function NextPage() {
  try {
    const finallythelinkisthereandidcthatmycodeisfingass = await RandomArticle()
    //if that doesnt work, ima crash out
    history.push(finallythelinkisthereandidcthatmycodeisfingass)
    console.log("The history (istole it from google) : " + history)
    iframe.src = finallythelinkisthereandidcthatmycodeisfingass 
  } catch(evilbaderror) {
    console.log("FUCK an error, AGAIN bro what am i doing for shit")
    console.log("heres that fucking error :" + evilbaderror.name + ", " + evilbaderror.message)
  }
}

function PreviousPage() {
  if (history[history.length - 2]) {
    const PreviousPage = history[history.length - 2]
    iframe.src = PreviousPage
    history.push(PreviousPage)
  } else {
    alert("No")
  }
}