let mood;           
let baoW;          
let baoH;          
let pleatCount;    
let baoColor;      
let wobble;        

let colorPalette = [
  [255, 205, 60],   // yellow
  [70, 190, 200],   // bluegreen
  [235, 110, 180],  // pink
  [140, 90, 200],   // purple
  [255, 140, 150]   // coral
];

function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent("sketch-holder");
  makeBao();
}

function makeBao() {
  mood = random(0, 1);

  baoW = map(mood, 0, 1, 280, 150);
  baoH = map(mood, 0, 1, 160, 300);
  pleatCount = round(map(mood, 0, 1, 5, 9));
  baoColor = random(colorPalette);

  wobble = random(-6, 6);
}

function draw() {
  background(250, 240, 225);

  push();
  translate(200, 230);

  // mouse Y
  let squeeze = map(mouseY, 0, 400, -25, 25);
  let w = baoW + wobble;
  let h = baoH - squeeze;

  // body
  noStroke();
  fill(baoColor[0], baoColor[1], baoColor[2]);
  ellipse(0, 0, w, h);
	
  //top
  let topY = -h / 2 + 10;
  fill(baoColor[0] * 0.85, baoColor[1] * 0.85, baoColor[2] * 0.85);
  ellipse(0, topY, w * 0.35, w * 0.22);

  stroke(baoColor[0] * 0.7, baoColor[1] * 0.7, baoColor[2] * 0.7);
  strokeWeight(2.5);
  for (let i = 0; i < pleatCount; i++) {
    let a = map(i, 0, pleatCount, 0, 360);
    let x1 = cos(radians(a)) * 4;
    let y1 = topY - 4;
    let x2 = cos(radians(a)) * (w * 0.16);
    let y2 = topY - 2 + sin(radians(a)) * 6;
    line(x1, y1, x2, y2);
  }
  noStroke();

  
  let eyeGap = 30;
  let eyeY = 10;
  fill(30);
  ellipse(-eyeGap, eyeY, 16, 16);
  ellipse(eyeGap, eyeY, 16, 16);
  fill(255);
  ellipse(-eyeGap + 3, eyeY - 3, 5, 5);
  ellipse(eyeGap + 3, eyeY - 3, 5, 5);
  
  fill(255, 150, 150, 160);
  ellipse(-eyeGap - 8, eyeY + 22, 26, 16);
  ellipse(eyeGap + 8, eyeY + 22, 26, 16);

  noFill();
  stroke(30);
  strokeWeight(3);
  arc(0, eyeY + 18, 26, 18, 0, PI);

  pop();
}

function mousePressed() {
  makeBao();
}

function keyPressed() {
  makeBao();
}
