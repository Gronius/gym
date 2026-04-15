/* menu script start */

let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  menu.classList.toggle('fa-bars');
  menu.classList.toggle('fa-xmark');
  navbar.classList.toggle('active');
}
/* menu script end */
// light gallery script start
  lightGallery(document.querySelector('.gallery'));

// light gallery script end 

//loader start 
// function loader() {
//   document.querySelector('.loader-container').classList.add('active');
// }
// function fadeOut() {
//   setTimeout(loader, 2500);
// }
// fadeOut();

function fadeOut() {
    // Використовуємо setTimeout, щоб дати користувачу подивитися на твій крутий gif
    setTimeout(() => {
        document.querySelector('.loader-container').classList.add('active');
    }, 2000);
}

// Запускаємо, як тільки все завантажиться
window.onload = fadeOut;