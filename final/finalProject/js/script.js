/**
 * Beth Templeton
 * Pixel Art
 * 
 * Pixel art drawing simulator. Use the mouse to click on the squares in the grid to create your own pixel art.
 * Use certain keys on the keyboard to select a specific fill colour.
 * k = black
 * r = red
 * g = green
 * b = blue 
 * m = magenta
 * p = pink
 * y = yellow
 * o = orange
 * 
 */

//Variables for size of squares and amount of squares in the grid.
const grid = 25;
const cellSize = 25;
const cols = 25;
const rows = 25;

//for button to clear the canvas 
let button;

const squares = [];//array to hold each square in the grid
//array to hold each fill colour 
const paintColour = ['black', 'red', 'green', 'blue', 'magenta', 'deepPink', 'yellow', 'orange'];
let paintColourIndex = 0;

let textPosition = {
    x: 310,
    y: 465
}
let myFont; 

const clearButton = {
    x: 250,
    y: 480,
    width: 80, 
    height: 30
}

/**
 * Setup size of grid and each position, colour and size of the individual
 * squares in the squares array. 
*/
async function setup() {
    createCanvas(500, 500);
    for(let x = 0; x < cols; x++){ //draw 25 columns of squares
        for(let y = 0; y < rows; y++){ //draw 25 rows of squares
            squares.push(//add a square to the array 
                {x: x*grid+cellSize/2, //horizontal position of square
                y: y*grid+cellSize/2,//vertical position of square
                width:cellSize,
                height: cellSize,
                colour: 'white'
                
        });
        }
    }
    //add font from google fonts
    myFont = await loadFont("assets/PressStart2P-Regular.ttf");
}


/**
 * Draw a grid of squares
*/
function draw() {
    background(0);
rectMode(CENTER);
drawGrid();
//console.log(checkOverlap);
instructions();
repaint();
}

//function to draw the grid with a white fill and black stroke
function drawGrid() {
    for(let s of squares){
        stroke(0);
        fill(s.colour);
        rect(s.x, s.y, s.width, s.height);
    }
}
//function for when button is pressed the grid fill turns back to white
function repaint() {
    push();
    fill(0);
    rect(clearButton.x, clearButton.y, clearButton.width, clearButton.height);
    fill(255);
    textFont(myFont);
    textAlign(CENTER, CENTER);
    text("CLEAR", clearButton.x, clearButton.y);
    pop();
    if(mouseIsPressed && pointInRect(mouseX, mouseY, clearButton)){
    for(let s of squares){
        s.colour = 'white';
    }
}
}

//when mouse is pressed in a square the fill colour of the square changes to one of the colours in the array
function mousePressed() {
    for(let s of squares){
        if(pointInRect(mouseX, mouseY, s)){
            s.colour = paintColour[paintColourIndex];
            // console.log(s.colour);
        }
    }
}
//when key is pressed select another colour in the array
function keyPressed () {
    if(key === "k"){
        paintColourIndex = 0; //change colour to black
    }
    if(key === "r"){
    paintColourIndex = 1; //change colour to red
    }
    if(key === "g"){
        paintColourIndex = 2;//change colour to green
    }
    if(key === "b"){
        paintColourIndex = 3;//change colour to blue
    }
    if(key === "m"){
        paintColourIndex = 4;//change colour to magenta
    }
    if(key === "p"){
        paintColourIndex = 5;//change colour to pink
    }
    if(key === "y"){
        paintColourIndex = 6;//change colour to yellow
    }
    if(key === "o"){
        paintColourIndex = 7;//change colour to orange
    }
}

//function to check if mouse is inside square
function pointInRect(px, py, r) {
  return (px > r.x -r.width/2 && px < r.x + r.width/2 && py > r.y-r.height/2 && py < r.y+r.height/2);
}


//add text to explain what each key on the keyboard does to change the colour and give my work a title
function instructions() {
    push();
    fill(255);
    noStroke();
    rect(250, 475, 500, 50);
    textFont(myFont);
    textSize(8);
    fill('black');
    text("k = Black", textPosition.x, textPosition.y);
    fill('red');
    text("r = Red", textPosition.x, textPosition.y+10);
    fill('blue');
    text("b = Blue", textPosition.x, textPosition.y+20);
    fill('green');
    text("g = Green", textPosition.x, textPosition.y+30);
    fill('magenta');
    text("m = Magenta", textPosition.x+90, textPosition.y);
    fill('deepPink');
    text("p = Pink", textPosition.x+90, textPosition.y+10);
    fill('yellow');
    text("y = Yellow", textPosition.x+90, textPosition.y+20);
    fill('orange');
    text("o = Orange", textPosition.x+90, textPosition.y+30);
    pop();
    push();
    textFont(myFont, 20);
    fill(0);
    text("Pixel Art", 20, 480);
    pop();
}