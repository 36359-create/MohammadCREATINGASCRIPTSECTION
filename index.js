var boxOne = document.getElementsByClassName('box')[0];
var running = false;

var toggleTransition = function () {
  if (!running) {
    boxOne.classList.add('horizTranslate');
  } else {
    boxOne.classList.remove('horizTranslate');
  }

  running = !running;
}

var boxTwo = document.getElementsByClassName('box2')[0];
var running2 = false;

var toggleTransition2 = function () {
  if (!running2) {
    boxTwo.classList.add('horizTranslate');
  } else {
    boxTwo.classList.remove('horizTranslate');
  }

  running2 = !running2;
}


var boxThree = document.getElementsByClassName('box3')[0];
var running3 = false;

var toggleTransition3 = function () {
  if (!running3) {
    boxThree.classList.add('horizTranslate');
  } else {
    boxThree.classList.remove('horizTranslate');
  }

  running3 = !running3;
}


var boxFour = document.getElementsByClassName('box4')[0];
var running4 = false;

var toggleTransition4 = function () {
  if (!running4) {
    boxFour.classList.add('horizTranslate');
  } else {
    boxFour.classList.remove('horizTranslate');
  }

  running4 = !running4;
}

var boxFive = document.getElementsByClassName('box5')[0];
var running5 = false;

var toggleTransition5 = function () {
  if (!running5) {
    boxFive.classList.add('horizTranslate');
  } else {
    boxFive.classList.remove('horizTranslate');
  }

  running5 = !running5;
}


var boxSix = document.getElementsByClassName('box6')[0];
var running6 = false;

var toggleTransition6 = function () {
  if (!running6) {
    boxSix.classList.add('horizTranslate');
  } else {
    boxSix.classList.remove('horizTranslate');
  }

  running6 = !running6;
} 


var boxSeven = document.getElementsByClassName('box9')[0];
var boxEight = document.getElementsByClassName('box9')[1];

var runningSeven = false;

var toggleTransition7 = function() {
  if(!runningSeven) 
  { 
    boxSeven.classList.add('horizTranslate');
    boxEight.classList.add('horizTranslate');
  } else {
    boxSeven.classList.remove('horizTranslate'); 
    boxEight.classList.remove('horizTranslate');

  }  

  runningSeven = !runningSeven;
}


var boxTen = document.getElementsByClassName('box12')[0];
var boxEleven = document.getElementsByClassName('box12')[1];

var runningTen = false;

var toggleTransition8 = function() {
  if(!runningTen) 
  { 
    boxTen.classList.add('horizTranslate');
    boxEleven.classList.add('horizTranslate');
  } else {
    boxTen.classList.remove('horizTranslate'); 
    boxEleven.classList.remove('horizTranslate');

  }  

  runningTen = !runningTen;
}