let centerX = 200;
let centerY = 200;
let radius = 140;

let clockNums = [];   
let prevProgress = 0; 

function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent("sketch-holder");

  angleMode(DEGREES);
  textAlign(CENTER, CENTER);
  textSize(30);

  for (let i = 0; i < 12; i++) {
    let num = i + 1;
    let angle = num * 30 - 90;  
    let x = centerX + cos(angle) * radius;
    let y = centerY + sin(angle) * radius;

    clockNums.push({
      num: num,
      x: x,
      y: y,
      knocked: false,
      dropY: 0
    });
  }
}

function draw() {
  background(255);

	
  noFill();
  stroke(0);
  strokeWeight(2);
  circle(centerX, centerY, radius * 2 + 40);
	

  let progress = second() * 6; // One full turn per minute

	
  let handAngle = progress - 90;
  push();
  translate(centerX, centerY);
  rotate(handAngle);
  stroke(200, 50, 50);
  strokeWeight(4);
  line(0, 0, radius - 10, 0);
  pop();

  for (let i = 0; i < 12; i++) {
    let item = clockNums[i];
    // Each number is 30 degrees apart. Twelve falls at the minute change.
    let triggerProgress = item.num * 30;
    if (progress < prevProgress) {
      item.knocked = item.num === 12;
      item.dropY = 0;
    }
    if (progress >= triggerProgress) item.knocked = true;

    if (!item.knocked) {
      fill(0);
      noStroke();
      text(item.num, item.x, item.y);
    } else {
      item.dropY = item.dropY + 4; //dropping speed
      if (item.y + item.dropY < height + 10) { 
        fill(0, 0, 0, max(0, 255 - item.dropY * 1.5));
        noStroke();
        text(item.num, item.x, item.y + item.dropY);
      }
    }
  }


  prevProgress = progress;
}
