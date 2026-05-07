const canvas = document.getElementById('SnakeCanvas');
const ctx = canvas.getContext('2d');
const box = 20;
let snake = [{ x: 10,y:10}] ;
let food = {};
let speed = 150
let  direction = "right"
let comidaConsumida = 0
function drawFood(){
    ctx.fillStyle = 'red'
    ctx.fillRect(food.x* box, food.y* box,box,box);
}
function generateFoodPosition(){
    let newFoodX, newFoodY;
    do{
        newFoodX = Math.floor(Math.random() * (canvas.width / box))
        newFoodY = Math.floor(Math.random() * (canvas.height /box))

    }while(snake.some(segment => segment.x === newFoodX && segment.y === newFoodY));
    return {x: newFoodX, y:newFoodY}
}
function drawSnake(){
    ctx.fillStyle = 'green';
    snake.forEach(segment =>{ 
        ctx.fillRect(segment.x * box,segment.y * box,box,box);    
        ctx.strokeStyle = '#f2f2f2';
        ctx.strokeRect(segment.x *  box,segment.y * box,box,box);

    })

}
function gameLoop(){
    drawBoard();
    drawSnake();
    moveSnake();
    drawFood();
    drawScore()

}
food = generateFoodPosition();
let game = setInterval(gameLoop, 150)
document.addEventListener('keydown', e=> {
    switch (e.key) {
        case "w" :
            if (direction !== "down") direction = "up";
            console.log("para cima");
            break;
        case "s" :
            if (direction !== "up") direction = "down";
            console.log("para baixo");
            break;
        case "a" :
            if (direction !== "right") direction = "left";
            console.log("esquerda");
            break;
        case "d" :
            if (direction !== "left") direction = "right";
            console.log("direita");
            break;
    }
})
function moveSnake (){
    const head = { x: snake[0].x, y: snake[0].y}
    switch (direction){
        case "up":
            head.y--;
            break;
        case "down":
            head.y++;
            break;
        case "left":
            head.x--;
            break;
        case "right":
            head.x++;
            break;
    }
    if (head.x === food.x && head.y === food.y){
        food = generateFoodPosition();
        comidaConsumida++;
        if (comidaConsumida % 5 === 0) {
            speed *= 0.8;
            clearInterval(game)
            game = setInterval(gameLoop, speed);


        }
    } else {
        snake.pop();
    }
    
    snake.unshift(head);
    if (head.x < 0 || head.x >= canvas.width / box || head.y < 0 || head.y >= canvas.width / box){
        clearInterval(game);
        alert("Game Over1");
        return;


    }
    /*if (snake.some(segment => segment.x === head.x && segment.y === head.y)){
        clearInterval(game);
        alert("Game Over2");
        return;

    }*/

}
function drawBoard(){
    ctx.clearRect(0,0, canvas.width, canvas.height);
    for (let i = 0; i< canvas.width / box; i++){
        for (let j = 0; j < canvas.height / box; j++){
            ctx.fillStyle = (i + j) % 2 === 0 ? "#ffffff" : "#cdcdcd";
            ctx.fillRect(i * box,j * box,box, box);
        }
    }
}
function drawScore(){
    ctx.fillStyle = "white"
    ctx.font = "30px Arial"
    ctx.fillText("Score: ${comidaConsumida}", 10, 30)
}