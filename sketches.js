// let s = function(p) {}
// new p5(s);

let cakes = [];

function preload() {
  cake = loadImage("cake.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  cake.resize(cake.width/3, cake.height/3)
}

function draw() {

  background(240);
  image(cake, mouseX, mouseY);

}


/* function preload() {
  cakes = loadImage("cake.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  cakes.resize(cakes.width/3, cakes.height/3)
}

function draw() {
  background ("lightblue")
  updateAndDrawCakes();
}

function mousePressed() {
  cakePower();
  let cake1 = createCake();
  cake1.x = mouseX;
  cake1.y = mouseY;
  cakes.push(cake1);
}

function updateAndDrawCakes() {
  for (let i = 0; i <= cakes.length - 1; i++) {
    let cake = cakes[i];
    drawCake(cake);
    cake.lifespan -= 1;
    
    if (cake.lifespan <= 0) {
      cakes.splice(i, 1);
    }
  }
}

function cakePower() {
  for (let i = 0; i < 20; i++) {
    let cake1 = createCake(random(400), random(400));
    append(cakes, cake1);
  }
}

function createCake() {
  let cake = {
    x: random(20, 380),
    y: random(20, 380),
    size: random(20, 75),
    lifespan: random(255, 300),
  };
  
  return cake;
}

function drawCake(cake) {
  noStroke();

  cake.size = cake.size * 0.99;
}
*/
