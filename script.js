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
let historyPos = -1

function init() {
  iframe.src = "assets/ScrollPrompt.GIF"
}

async function RandomArticle() {
  const okBrutherimdone = await $.getJSON(randomArticleLink);
  
  const pages = Object.values(okBrutherimdone.query.pages)
  
  const article = pages[0]

  return article.fullurl
}
console.log(RandomArticle())

async function NextPage() {
  if ( history[historyPos + 1] ) { //check if we already have an item in the history
    historyPos = historyPos + 1 
    iframe.src = history[historyPos]
    iframe.addEventListener("load", RemoveWikipediaStuffFromTheWikipediaPage())
  } else {
    try {
      const THElink = await RandomArticle()
      //if that doesnt work, ima crash out
      history.push(THElink)
      historyPos = historyPos + 1
      console.log("The history (istole it from google) : " + history) //yeah im da evil hacker 
      iframe.src = THElink 
      iframe.addEventListener("load", RemoveWikipediaStuffFromTheWikipediaPage())
    } catch(evilbaderror) {
      console.log("breh an error, AGAIN bro what am i doing for stoopid stuff")
      console.log("heres that bad error :" + evilbaderror.name + ", " + evilbaderror.message)
    }
  } 
}

function PreviousPage() {
  if (history[historyPos - 1]) {
    const PreviousPage = history[historyPos - 1]
    iframe.src = PreviousPage
    historyPos = historyPos - 1
    iframe.addEventListener("load", RemoveWikipediaStuffFromTheWikipediaPage())
  } else {
    alert("No")
  }
}

function RemoveWikipediaStuffFromTheWikipediaPage() {
  sudo const pfffusefulluiisslop = iframe.contentWindow.document.getElementById("vector-main-menu-dropdown-checkbox")
  pfffusefulluiisslop.remove()
}

init()