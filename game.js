// Game variables
var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;

// Function to start the next sequence and generate a new color
function nextSequence() {
    // Reset user pattern for each new level
    userClickedPattern = [];
    
    // Increment and update level
    level++;
    $("#level-title").text("Level " + level);

    // Choose a random color
    var randomNumber = Math.floor(Math.random() * 4);
    var randomColourChosen = buttonColours[randomNumber];
    gamePattern.push(randomColourChosen);

    // Visual and sound feedback for the chosen color
    $("#" + randomColourChosen).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomColourChosen);
    animatePress(randomColourChosen);
}

// Event listener for button clicks (user input)
$(".btn").click(function() {
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    // Visual and sound feedback for user's chosen color
    playSound(userChosenColour);
    animatePress(userChosenColour);

    // Check if user's input matches the game pattern
    checkAnswer(userClickedPattern.length - 1);
});

// Function to check the user's answer against the game pattern
function checkAnswer(currentLevel) {
    // Check if the current input matches the game pattern
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        console.log("success");

        // Check if the user has completed the current sequence
        if (userClickedPattern.length === gamePattern.length) {
            // Continue to the next level after a delay
            setTimeout(function() {
                nextSequence();
            }, 1000);
        }
    } else {
        // If the user gets it wrong
        console.log("wrong");

        // Play wrong sound, show game-over effect, and restart
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 200);

        $("#level-title").text("Game Over, Press Any Key to Restart");
        startOver();
    }
}

// Function to reset the game
function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
}

// Function to play sound for a given color
function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

// Function to animate button press for a given color
function animatePress(currentColour) {
    $("#" + currentColour).addClass("pressed");
    setTimeout(function() {
        $("#" + currentColour).removeClass("pressed");
    }, 100);
}

// Detect keyboard press to start the game
$(document).keydown(function() {
    if (!started) {
        $("#level-title").text("Level " + level);
        started = true;
        nextSequence();
    }
});
