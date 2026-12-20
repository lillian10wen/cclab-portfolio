function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent("sketch-holder");
  background('#81FA00');
}

function draw() {
  background(0, 255, 30);

  // Move the starting point to the center
  translate(width / 2, height / 2);

  let movement = frameCount * 0.01;

  // First loop
  for (let ring = 1; ring < 16; ring++) {

    let radius = ring * 22;
    let numberOfCircles = ring * 6;
    let circleSize = map(ring, 1, 15, 7, 52);

    // Makes the tunnel expand and contract
    let pulse = sin(frameCount * 0.04 + ring * 0.5) * 5;

    // Second loop
    for (let i = 0; i < numberOfCircles; i++) {

      let angle = i * TWO_PI / numberOfCircles;

      // Even and odd rings rotate in opposite directions
      if (ring % 2 == 0) {
        angle = angle + movement;
      } else {
        angle = angle - movement;
      }

      let x = cos(angle) * (radius + pulse);
      let y = sin(angle) * (radius + pulse);

      // Black shadow
      fill(0);
      circle(x + 7, y + 7, circleSize);

      // White highlight
      fill(255);
      circle(x - 5, y - 5, circleSize);

      // Pink circle
      if (ring % 2 == 0) {
        fill(255, 0, 220);
      } else {
        fill(230, 0, 255);
      }

      circle(x, y, circleSize - 5);
    }
  }
}
