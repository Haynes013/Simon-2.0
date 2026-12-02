var started = false;
var buttonColors = ["red", "green", "blue", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

var sounds = {
  red: new Audio("sounds/red.mp3"),
  green: new Audio("sounds/green.mp3"),
  blue: new Audio("sounds/blue.mp3"),
  yellow: new Audio("sounds/yellow.mp3"),
};

var level = 0;

$(".btn").click(function () {
  var userClickedColor = $(this).attr("id");
  userClickedPattern.push(userClickedColor);
  playSound(userClickedColor);
  animatePress(userClickedColor);
  checkAnswer(userClickedPattern.length - 1);
});

function nextSequence() {
  userClickedPattern = [];
  level++;
  $("#level-title").text("Level " + level);
  var randomNumber = Math.floor(Math.random() * 4);
  var randomColor = buttonColors[randomNumber];
  gamePattern.push(randomColor);
  playSound(randomColor);
  animatePress(randomColor);
  playSequence();
}

function playSequence() {
  gamePattern.forEach(function (color, index) {
    setTimeout(function () {
      playSound(color);
      animatePress(color);
    }, index * 600); // 600ms between each color — tune to taste
  });
}

function animatePress(currentColor) {
  $("#" + currentColor)
    .addClass("pressed")
    .animate({ opacity: 0.5 }, 100)
    .animate({ opacity: 1 }, 100);

  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

function playSound(name) {
  // Without this, if the same color is picked twice in a row quickly (or the user double-clicks), the second .play() won't restart the audio — it'll just be ignored because the clip is already playing.
  sounds[name].currentTime = 0;
  sounds[name].play();
}

$(document).keydown(function (event) {
  if (event.key === "Enter") {
    if (!started) {
      $("#level-title").text("Level " + level);
      nextSequence();
      started = true;
    }
  }
});

function checkAnswer(currentLevel) {
  console.log("gamePattern:", gamePattern);
  console.log("userClickedPattern:", userClickedPattern);

  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("Success");
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSequence();
      }, 1000);
    }
  } else {
    console.log("Wrong");
  }
}
