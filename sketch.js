//katherine kim and susan nguyen, pd. 6

let cardState = "front";

let buttonPlacement = {x: 170, y: 50,};

function setup() {
  createCanvas(350, 500);
  //HELPPPPPPPPPPPPPPPPPPPPPPPPPP
}

function draw() {
  background(' #CCE5FF');
  
  if (cardState === "front") {
    drawFront();
  } else if (cardState === "inside") {
    drawInside();
  } else if (cardState === "back") {
    drawBack();
  }
}

function drawFront
