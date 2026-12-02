var buttonColors = ["red", "green", "blue", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

var sounds = {
  red: new Audio("sounds/red.mp3"),
  green: new Audio("sounds/green.mp3"),
  blue: new Audio("sounds/blue.mp3"),
  yellow: new Audio("sounds/yellow.mp3"),
};

function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);
  var randomColor = buttonColors[randomNumber];
  gamePattern.push(randomColor);
  $("#" + randomColor)
    .animate({ opacity: 0.5 }, 100)
    .animate({ opacity: 1 }, 100);
}

$(".btn").click(function () {
  var userClickedColor = $(this).attr("id");
  userClickedPattern.push(userClickedColor);
  console.log(userClickedPattern);
});
