function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent("sketch-holder");
}

function draw() {
  // sky
  background(150, 210, 250);

  // sun
  noStroke();
  fill(255, 220, 0);
  ellipse(70, 70, 50, 50);

  // sea
  fill(20, 80, 150);
  rect(0, 150, 400, 250);

  // waves
  stroke(255);
  for (let x = 0; x < 250; x += 60) {
    line(x, 220, x + 10, 215);
    line(x + 10, 215, x + 20, 225);
    line(x + 20, 225, x + 30, 220);
  }

  // cliff
  noStroke();
  fill(70, 140, 70);
  triangle(210, 400, 400, 180, 400, 400);

  // bench
  push();
  translate(260, 270);
  rotate(-0.1);
  fill(130, 80, 40);
  rect(0, 0, 110, 15);   // seat
  rect(10, 15, 10, 45);  // left leg
  rect(90, 15, 10, 45);  // right leg
  pop();

  // person
  fill(255, 165, 0);
  rect(290, 230, 20, 40); // body

  fill(255, 180, 190);
  ellipse(300, 220, 25, 25); // head
}
