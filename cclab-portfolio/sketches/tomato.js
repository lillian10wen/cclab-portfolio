let scene = "menu";
let difficulty = 0;
let levels = ["Easy", "Hard", "Very Hard"];

let player;
let tomatoes = [];
let items = [];

let score = 0;
let elapsed = 0;
let lives = 3;
let knife = false;
let mom = false;

let startedAt = 0;
let nextTomato = 0;
let nextItem = 0;
let penalties = 0;
let message = "";
let messageUntil = 0;

// DOM 
let foodInput;
let calmBox;

function setup() {
  let cnv = createCanvas(600, 400);
  cnv.parent("sketch-holder");
  textAlign(CENTER, CENTER);

  // 1. Controls
  let panel = createDiv();
  panel.parent("game-controls");
  panel.style("font-family", "sans-serif");
  panel.style("font-size", "16px");
  panel.style("color", "#414141");

  let label = createSpan("The food I hated as a kid: ");
  label.parent(panel);

  foodInput = createInput("cherry tomatoes");
  foodInput.parent(panel);

  calmBox = createCheckbox(" Calm mode (no flashing)", false);
  calmBox.parent(panel);
}

function draw() {
  background(255, 242, 222);
  noStroke();

  switch (scene) {
    case "menu":
      drawMenu();
      break;

    case "game":
      drawGame();
      break;

    case "end":
      drawEnd();
      break;
  }
}

// start
function drawMenu() {
  describe("Start screen. Title: No Cherry Tomatoes! Three buttons: Easy, Hard, Very Hard. " +
           "Click a button to choose. " +
           "A child sits at the table, already knowing what is on the plate.");

  fill(65);
  textSize(30);
  text("No Cherry Tomatoes!", 300, 60);

  textSize(17);
  text("I don't like " + foodInput.value() + ".", 300, 105);
  text("And here they are again...", 300, 133);

  button(60, 180, 140, 50, "Easy", true);
  button(230, 180, 140, 50, "Hard", true);
  button(400, 180, 140, 50, "Very Hard", true);

  fill(65);
  textSize(14);
  text("Slow + help", 130, 250);
  text("Faster + collect tools", 300, 250);
  text("Fastest + no tools", 470, 250);

  textSize(16);
  text("Click a mode to start", 300, 300);
  text("LEFT / RIGHT to move", 300, 330);
  text("Survive longer to score more.", 300, 360);
}

// new round
function startGame(level) {
  difficulty = level;
  player = new Player();

  tomatoes = [];
  items = [];

  score = 0;
  elapsed = 0;
  penalties = 0;
  lives = 3;

  knife = false;
  mom = false;
  message = "";

  startedAt = millis();
  nextTomato = millis() + 600;
  nextItem = millis() + 2500;

  scene = "game";
}

// game screen
function drawGame() {
  describe("Game screen. You are a figure in blue at the bottom. " +
           "Red tomatoes fall from the top. Lives: " + lives +
           ". Score: " + score + ". " +
           "It is raining the thing you never wanted.");

  elapsed = (millis() - startedAt) / 1000;

  // 
  fill(229, 200, 164);
  rect(0, 305, width, 95);

  let step = min(deltaTime / 16.67, 2);
  player.move(step);

  // 3mode, 3 speed
  let intervals = [950, 550, 300];
  let speeds = [2, 3.2, 4.5];

  if (millis() >= nextTomato) {
    tomatoes.push(new Tomato(speeds[difficulty]));
    nextTomato = millis() + intervals[difficulty];
  }

  // hard mode
  if (difficulty === 1 && millis() >= nextItem) {
    let kind = random() < 0.5 ? "knife" : "mom";
    items.push(new Item(kind));
    nextItem = millis() + 5000;
  }

  for (let i = tomatoes.length - 1; i >= 0; i--) {
    let t = tomatoes[i];

    t.move(step);
    t.show();

    if (t.y > height + 25) {
      tomatoes.splice(i, 1);
    } else if (player.touches(t) &&
               millis() >= player.safeUntil) {
      penalties += t.special ? 10 : 5;
      lives--;
      player.safeUntil = millis() + 1000;

      say(t.special ? "Oh no! -10" : "Nope! -5");
      tomatoes.splice(i, 1);
    }
  }

  for (let i = items.length - 1; i >= 0; i--) {
    let item = items[i];

    item.move(step);
    item.show();

    if (player.touches(item)) {
      if (item.kind === "knife") {
        knife = true;
        say("Knife collected! Press J to cut.");
      } else {
        mom = true;
        say("Help collected! Press K for Mom.");
      }

      items.splice(i, 1);
    } else if (item.y > height + 25) {
      items.splice(i, 1);
    }
  }

  player.show();

  score = max(0, floor(elapsed) - penalties);
  drawHUD();

  if (lives <= 0) {
    scene = "end";
  }
}

// ---------- 分数和道具按钮 ----------

function drawHUD() {
  fill(255, 242, 222);
  rect(0, 0, width, 108);

  fill(65);
  textSize(16);
  text(levels[difficulty], 75, 23);
  text("Score: " + score, 230, 23);
  text("Time: " + floor(elapsed), 390, 23);
  text("Lives: " + lives, 535, 23);

  if (difficulty === 0) {
    button(15, 45, 170, 34,
           knife ? "Knife ready (J)" : "Get knife (J)", true);
    button(415, 45, 170, 34, "Mom, help! (K)", true);
  } else if (difficulty === 1) {
    button(15, 45, 170, 34,
           knife ? "Knife ready (J)" : "Catch a knife", knife);
    button(415, 45, 170, 34,
           mom ? "Use Mom (K)" : "Catch Mom", mom);
  } else {
    fill(65);
    textSize(15);
    text("No tools. Keep dodging!", 300, 62);
  }

  fill(65);
  textSize(14);

  if (millis() < messageUntil) {
    text(message, 300, 94);
  } else if (knife) {
    text("Press J to cut the nearest tomato. LEFT / RIGHT to dodge.",
         300, 94);
  } else {
    text("LEFT / RIGHT to dodge. Avoid the ! tomatoes.",
         300, 94);
  }
}

// end

function drawEnd() {
  describe("Game over. Mode: " + levels[difficulty] +
           ". Survived " + floor(elapsed) + " seconds. Final score: " + score +
           ". Press Enter to play again. " +
           "The plate is empty now, but the feeling stays.");

  fill(65);
  textSize(29);
  text("Too many tomatoes!", 300, 75);

  textSize(18);
  text("Mode: " + levels[difficulty], 300, 135);
  text("Survived: " + floor(elapsed) + " seconds", 300, 175);
  text("Final score: " + score, 300, 215);

  textSize(17);
  text("I still don't like " + foodInput.value() + ".", 300, 260);

  button(190, 305, 220, 50, "Play again (Enter)", true);
}

//tool

function useMom() {
  if (difficulty === 0 || (difficulty === 1 && mom)) {
    tomatoes = [];
    mom = false;
    say("Mom ate them. Thanks, Mom!");
  }
}

function getKnife() {
  if (difficulty === 0) {
    knife = true;
    say("Knife ready! Press J to cut.");
  }
}

function cutNearest() {
  let nearest = -1;          
  let shortest = Infinity;  

  for (let i = 0; i < tomatoes.length; i++) {
    let d = dist(player.x, player.y, tomatoes[i].x, tomatoes[i].y);
    if (d < shortest) {
      shortest = d;
      nearest = i;
    }
  }

  if (nearest !== -1) {
    tomatoes.splice(nearest, 1);
    say("Chop!");
  }
}


function mousePressed() {
  if (mouseX < 0 || mouseX > width ||
      mouseY < 0 || mouseY > height) {
    return;
  }

  if (scene === "menu") {
    for (let i = 0; i < 3; i++) {
      if (inside(60 + i * 170, 180, 140, 50)) {
        startGame(i);
        return;
      }
    }
  } else if (scene === "game") {
    if (inside(15, 45, 170, 34)) {
      getKnife();
      return;
    }
    if (inside(415, 45, 170, 34)) {
      useMom();
      return;
    }
  } else if (scene === "end") {
    if (inside(190, 305, 220, 50)) {
      scene = "menu";
    }
  }
}


function keyPressed() {
  // 正在输入框里打字时，不要触发游戏按键
  if (document.activeElement === foodInput.elt) {
    return;
  }

  switch (scene) {
    case "game":
      
      if (key === 'j' || key === 'J') {
        if (knife) {
          cutNearest();
        } else {
          getKnife();
        }
      }
    
      if (key === 'k' || key === 'K') {
        useMom();
      }
      break;

    case "end":
      if (keyCode === ENTER) {
        scene = "menu";
      }
      break;
  }

  if (keyCode === LEFT_ARROW || keyCode === RIGHT_ARROW) {
    return false;
  }
}


function inside(x, y, w, h) {
  return mouseX >= x && mouseX <= x + w &&
         mouseY >= y && mouseY <= y + h;
}

function button(x, y, w, h, label, enabled) {
  noStroke();
  fill(enabled ? color(255, 215, 130) : color(215));
  rect(x, y, w, h, 8);

  fill(60);
  textSize(15);
  text(label, x + w / 2, y + h / 2);
}

function say(words) {
  message = words;
  messageUntil = millis() + 1500;
}

//player

class Player {
  constructor() {
    this.x = 300;
    this.y = 350;
    this.r = 20;
    this.speed = 5;
    this.safeUntil = 0;
  }

  move(step) {
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.speed * step;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.speed * step;
    }

    this.x = constrain(this.x, 25, width - 25);
  }

  touches(other) {
    return dist(this.x, this.y, other.x, other.y) <
           this.r + other.r;
  }

  show() {
    if (!calmBox.checked() &&
        millis() < this.safeUntil &&
        floor(millis() / 250) % 2 === 0) {
      return;
    }

    noStroke();
    fill(95, 135, 215);
    rect(this.x - 16, this.y, 32, 30, 6);

    fill(255, 205, 170);
    circle(this.x, this.y - 12, 36);

    fill(50);
    circle(this.x - 6, this.y - 15, 3);
    circle(this.x + 6, this.y - 15, 3);

    stroke(50);
    line(this.x - 5, this.y - 5, this.x + 5, this.y - 5);
    noStroke();
  }
}

//tomato

class Tomato {
  constructor(speed) {
    this.x = random(25, width - 25);
    this.y = -25;
    this.r = 17;
    this.special = random() < 0.2;
    this.speed = speed + random(0, 0.8);
  }

  move(step) {
    this.y += this.speed * step;
  }

  show() {
    noStroke();
    fill(this.special ? color(145, 30, 70) : color(235, 65, 60));
    circle(this.x, this.y, this.r * 2);

    fill(65, 135, 65);
    ellipse(this.x, this.y - 15, 17, 7);

    if (this.special) {
      fill(255);
      textSize(22);
      text("!", this.x, this.y + 2);
    }
  }
}

// drop
class Item {
  constructor(kind) {
    this.kind = kind;
    this.x = random(30, width - 30);
    this.y = -25;
    this.r = 19;
  }

  move(step) {
    this.y += 2 * step;
  }

  show() {
    noStroke();
    fill(this.kind === "knife" ?
         color(170, 220, 250) : color(250, 195, 225));

    rect(this.x - 19, this.y - 19, 38, 38, 8);

    fill(45);
    textSize(12);
    text(this.kind === "knife" ? "Knife" : "Mom", this.x, this.y);
  }
}
