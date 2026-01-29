

const spidey1 = document.getElementById('spidey1');
const spidey2 = document.getElementById('spidey2');
const container = document.getElementById('imag');

let x = 530;
let y = 240;
const step = 20;

document.addEventListener('keydown', (e) => {
    spidey1.src = '/IMAGES/spidey-walk1.gif';
    // spidey2.src = '/IMAGES/spidey-walk1.gif';

    const containerRect = container.getBoundingClientRect();
    const spidey1Rect = spidey1.getBoundingClientRect();

    const maxX = containerRect.width - spidey1Rect.width;
    const maxY = containerRect.height - spidey1Rect.height;

    switch (e.key) {
        case 'ArrowRight':
            spidey1.src = '/IMAGES/spidet-webball.gif'
            // x = Math.min(x + step, maxX);
            break;
        case 'ArrowLeft':
            // x = Math.max(x - step, 0);
            break;
        case 'ArrowDown':
            spidey1.src = '/IMAGES/spidey-lowblock.gif'
            // y = Math.min(y + step, maxY);
            break;
        case 'ArrowUp':
            spidey1.src = "/IMAGES/spidey-upper.gif";
            // spidey1.src = "/IMAGES/spider-sting.gif";
            // y = Math.max(y - step, 0);
            break;
        default:
        return;
    }

    spidey1.style.left= x + 'px';
    spidey1.style.top = y + 'px';
});

document.addEventListener('keyup', (e) => {
    spidey1.src = '/IMAGES/spidey-scratchin.gif'
});

///////////////////////////////////////////////////////////////////////////////





// let spideyAction = document.getElementById('spideystanding');

// let x = 0; // horizontal position
// let y = 400; // vertical position
// const step = 20; // movement speed

// document.addEventListener('keydown', (e) => {
    
//     // change to walking GIF when moving
//     spideyAction.src = '/IMAGES/spidey-walk1.gif';

//     switch (e.key) {
//         case 'ArrowRight':            
//             x += step;
//             break;
//         case 'ArrowLeft':
//             x -= step;
//             break;
//         case 'ArrowUp':           
//             y -= step;
//             break;
//         case 'ArrowDown':
//             y += step;
//             break;
//         default:
//             return; // ignore other keys
//     };

//     spideyAction.style.left = x + 'px';
//     spideyAction.style.top = y + 'px';
// });














// let spideyAction = document.getElementById('spideystanding');


// spideyAction.addEventListener('click', () => {
//     spideyAction.setAttribute("src", '/IMAGES/spidey-walk1.gif');
            
// })


/*

let spideyAction = document.getElementById('spideystanding');

let position = 0; // keeps track of how far Spidey moved

spideyAction.addEventListener('click', (e) => {

    
    // 1️⃣ Change to walking GIF
    spideyAction.src = '/IMAGES/spidey-walk1.gif';
    
    // 2️⃣ Move Spidey forward
    position += 20; // move 20px every click
    spideyAction.style.left = position + 'px';

        
});

*/

// let isWalking = false;

// spideyAction.addEventListener('click', () => {

//     if (!isWalking) {
//         spideyAction.src = '/IMAGES/spidey-walk1.gif';
//         isWalking = true;
//     } else {
//         spideyAction.src = '/IMAGES/spidey-scratchin.gif';
//         isWalking = false;
//     }

//     position += 20;
//     spideyAction.style.left = position + 'px';
// });


/////////////////////////////////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////////////////////


