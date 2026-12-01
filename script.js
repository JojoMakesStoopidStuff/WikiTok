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
  
  const pages = Object.values(okBrutherimdone.query.pages)
  
  const article = pages[0]

  return article.fullurl
}
console.log(RandomArticle())

async function NextPage() {
  try {
    const THElink = await RandomArticle()
    //if that doesnt work, ima crash out
    history.push(THElink)
    console.log("The history (istole it from google) : " + history) //yeah im da evil hacker 
    iframe.src = THElink 
  } catch(evilbaderror) {
    console.log("FUCK an error, AGAIN bro what am i doing for stoopid stuff")
    console.log("heres that bad error :" + evilbaderror.name + ", " + evilbaderror.message)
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
