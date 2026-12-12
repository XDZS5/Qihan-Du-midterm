let blocks = [];
let palette = ["#f2f2ee", "#f2f2ee", "#f2f2ee", "#d62828", "#1d3fbb", "#f5c400"];
let gridSize = 6;
let apart = 0;

class Block {
  constructor(x, y, w, h, c) {
    this.homeX = x;
    this.homeY = y;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.c = c;
    this.angle = 0;
    this.dirX = random(-1, 1);
    this.dirY = random(-1, 1);
    this.spin = random(-PI, PI);
    this.walkX = 0;
    this.walkY = 0;
  }

  update(amount) {
    this.walkX += random(-0.6, 0.6);
    this.walkY += random(-0.6, 0.6);
    this.walkX *= 0.98;
    this.walkY *= 0.98;
    this.x = this.homeX + this.dirX * 160 * amount + this.walkX * amount;
    this.y = this.homeY + this.dirY * 160 * amount + this.walkY * amount;
    this.angle = this.spin * amount;
  }

  show() {
    push();
    translate(this.x + this.w / 2, this.y + this.h / 2);
    rotate(this.angle);
    stroke(15);
    strokeWeight(6);
    fill(this.c);
    rect(-this.w / 2, -this.h / 2, this.w, this.h);
    pop();
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  makeBlocks();
}

function makeBlocks() {
  blocks = [];
  let size = min(width, height) * 0.6;
  let left = (width - size) / 2;
  let top = (height - size) / 2;
  let cols = [0];
  let rows = [0];
  for (let i = 1; i < gridSize; i++) {
    cols.push(random(0.1, 0.9));
    rows.push(random(0.1, 0.9));
  }
  cols.push(1);
  rows.push(1);
  cols.sort();
  rows.sort();
  for (let i = 0; i < cols.length - 1; i++) {
    for (let j = 0; j < rows.length - 1; j++) {
      let x = left + cols[i] * size;
      let y = top + rows[j] * size;
      let w = (cols[i + 1] - cols[i]) * size;
      let h = (rows[j + 1] - rows[j]) * size;
      if (w > 4 && h > 4) {
        blocks.push(new Block(x, y, w, h, random(palette)));
      }
    }
  }
}

function draw() {
  background(17);
  apart = (1 - cos(frameCount * 0.01)) / 2;
  apart = pow(apart, 2);
  for (let i = 0; i < blocks.length; i++) {
    blocks[i].update(apart);
    blocks[i].show();
  }
}

function mousePressed() {
  makeBlocks();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeBlocks();
}
