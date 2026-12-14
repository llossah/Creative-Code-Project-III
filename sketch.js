let logo;
 
async function setup()  {logo = await loadImage("assets/SQuare.svg")
  createCanvas(400, 400);
}
function draw() {
  background(0);
  if (mouseIsPressed) { image(logo,75,75,250,250)}
  else{ 
  image(logo,100,100,200,200)
}
}