const myImage = document.querySelector("img");

//fountain toggle
myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/Fountain.png") {
    myImage.setAttribute("src", "images/Fountain001.png");
  } else {
    myImage.setAttribute("src", "images/Fountain.png");
  }
});
//button & its function
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Who is there?");
  if (!myName) {
    localStorage.setItem("name", 'Anonymous');
    myHeading.textContent = `Logged in as "Anonymous"`;
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Logged in as "${myName}"`;
  }
}

if (!localStorage.getItem("Curse")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("Curse");
  myHeading.textContent = `Logged in as "${storedName}"`;
}
myButton.addEventListener("click", () => {
  setUserName();
});