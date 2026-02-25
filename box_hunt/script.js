function getRandomPosition(){

    const playArea =document.getElementById()
}

/*

1) Where can the box move?
2) How do I generate random positions?
3) How do I make it stay inside?
4) How do I move it again and again?

*/

//1) Where can the box move?
    // box.style.left = ? 
    // box.style.top = ? 

// 

// How do I generate random positions

/*
 Math.random()  => it gives value 0 to 1
--> will multiple with max width 

 Math.random() * width

 --> what max width allowed? 
     so that box stay inside play area
    
     (left) maxX = playAreaWidth - boxWidth
     (top)  maxY = playAreaHeight - boxHeight
     
     so final logic if we combine it:- 
  --> now box will stay inside 

     randomX = Math.random() *  maxX
     randomY = Math.random()  * maxY

   
    --> what property need to control the moving of box ?

    --> when should the box move ?
    --> every 2 seconds ?
    --> after mouse click ?
    --> continously?

    as per question It keep switching locations

    we use  setInterval()

    algorithm :-
    every 2 seconds-> generate new random position apply left and top

     
     --->   what is reaction time ?
            It is time when box appeared - time when user clicked
      
     --->   need to store (startTime)

            # when box appears:-
              startTime = Date.now()

              reactionTime = Date.now() - startTime
                             Later time - earlier time

      ---> Here Date.now() returns:
           The current time in milliseconds since January 1, 1970 (UTC).
           That’s called a timestamp.
           
          ---> move box randomly:- 
           
          function moveBox(){
            const box = document.getelementById("box");
            const position = getRandomPosition();

             
             box.style.left = position.x + "px";
             box.style.top = positio.x + "px";
            
            }

      ---> How to keep moving box randomly
         
        we use setInternval(moveBox , 2000)  // every 2 seconds box moves
 
       */



