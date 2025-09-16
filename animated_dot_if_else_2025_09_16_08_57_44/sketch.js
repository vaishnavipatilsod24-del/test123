let xyz = 0;

function setup() {
  createCanvas(400, 400);
  background("yellow");
  strokeWeight(10);
  frameRate(20);
}

function draw() {
  xyz = xyz + 1;

  point(200, xyz);
  if (xyz == 200) {
    xyz = point(200, 200);
  } else if (xyz >= 100) {
    background("red");
  }
}
