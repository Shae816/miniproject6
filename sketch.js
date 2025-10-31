/*
  Check our the GOAL and the RULES of this exercise at the bottom of this file.
  
  After that, follow these steps before you start coding:

  1. rename the dancer class to reflect your name (line 35).
  2. adjust line 20 to reflect your dancer's name, too.
  3. run the code and see if a square (your dancer) appears on the canvas.
  4. start coding your dancer inside the class that has been prepared for you.
  5. have fun.
*/

let dancer;

function setup() {
  // no adjustments in the setup function needed...
  let canvas = createCanvas(windowWidth, windowHeight);
  //canvas.parent("p5-canvas-container");

  // ...except to adjust the dancer's name on the next line:
  dancer = new Shae(width / 2, height / 2,1,0.7,160,160,1);
}

function draw() {
  // you don't need to make any adjustments inside the draw loop
  background(0);
  //drawFloor(); // for reference only

  dancer.update();
  dancer.display();
}

// You only code inside this class.
// Start by giving the dancer your name, e.g. LeonDancer.
class Shae {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;
    this.speed=1
    this.speed2=0.7
    this.dia=160
    this.dia1=160
    this.speed3=1
    
  }
  update() {
    // update properties here to achieve
    // your dancer's desired moves and behaviour
    
    
  }
  display() {
    // the push and pop, along with the translate 
    // places your whole dancer object at this.x and this.y.
    // you may change its position on line 19 to see the effect.
    push();
    
    this.x+=this.speed3
    //this.y = height*2/3-noise(sin(frameCount*0.01))*400;
    this.y=height/2+noise(frameCount*0.01)*300

  
    if(this.x>width||this.x<0){
      this.speed3=-this.speed3
    }
    
    
    this.dia+=this.speed
    this.dia1+=this.speed2
    if(this.dia > 180 || this.dia < 150) {
    this.speed = -this.speed;
  }
  if (this.dia1 > 180 || this.dia1 < 150) {
    this.speed2 = -this.speed2;
  }
    translate(this.x, this.y);

    // ******** //
    // ⬇️ draw your dancer from here ⬇️
   
  let limbangle1 = sin(frameCount * 0.09) * 0.4;
  let limbangle2 = sin(frameCount * 0.09) * -0.4;
  let limangle3 = sin(frameCount * 0.06) * 0.2;

  push();
  rotate(limbangle1);
    fill(255, 254, 208, 230);
  ellipse(90, 10, 80, 60);
  pop();

  rotate(limangle3);

  push();
  rotate(limbangle2);
    fill(255, 254, 208, 230);
  ellipse(-90, 10, 80, 60);
  pop();  
  fill(255, 255, 255, 250);
  
  
  stroke(0, 0, 0, 50);
  strokeWeight(3);
  ellipse(0, 0, this.dia,this.dia1);
    
  fill(216, 189, 171, 100);
  noStroke();
  ellipse(0, -10, 70, 30);

  noFill();
  stroke(0, 0, 0, 100);
  strokeWeight(3);
  circle(35, -10, 20);
  circle(-35, -10, 15);
    stroke(100)
    fill(100)
    circle(35,-10,11)
    circle(-35,-10,6)


    // ⬆️ draw your dancer above ⬆️
    // ******** //

    // the next function draws a SQUARE and CROSS
    // to indicate the approximate size and the center point
    // of your dancer.
    // it is using "this" because this function, too, 
    // is a part if your Dancer object.
    // comment it out or delete it eventually.
    this.drawReferenceShapes()

    pop();
  }
  drawReferenceShapes() {
    noFill();
    stroke(255, 0, 0);
    line(-5, 0, 5, 0);
    line(0, -5, 0, 5);
    stroke(255);
    rect(-100, -100, 200, 200);
    fill(255);
    stroke(0);
  }
}



/*
GOAL:
The goal is for you to write a class that produces a dancing being/creature/object/thing. In the next class, your dancer along with your peers' dancers will all dance in the same sketch that your instructor will put together. 

RULES:
For this to work you need to follow one rule: 
  - Only put relevant code into your dancer class; your dancer cannot depend on code outside of itself (like global variables or functions defined outside)
  - Your dancer must perform by means of the two essential methods: update and display. Don't add more methods that require to be called from outside (e.g. in the draw loop).
  - Your dancer will always be initialized receiving two arguments: 
    - startX (currently the horizontal center of the canvas)
    - startY (currently the vertical center of the canvas)
  beside these, please don't add more parameters into the constructor function 
  - lastly, to make sure our dancers will harmonize once on the same canvas, please don't make your dancer bigger than 200x200 pixels. 
*/