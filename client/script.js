// let navbar = document.querySelector('.navbar');

// document.querySelector('#menu-btn').onclick = () =>{
//     navbar.classList.toggle('active');
//     searchForm.classList.remove('active');
//     cartItem.classList.remove('active');
// }

// let searchForm = document.querySelector('.search-form');

// document.querySelector('#search-btn').onclick = () =>{
//     searchForm.classList.toggle('active');
//     navbar.classList.remove('active');
//     cartItem.classList.remove('active');
// }

// let cartItem = document.querySelector('.cart-items-container');

// document.querySelector('#cart-btn').onclick = () =>{
//     cartItem.classList.toggle('active');
//     navbar.classList.remove('active');
//     searchForm.classList.remove('active');
// }

// window.onscroll = () =>{
//     navbar.classList.remove('active');
//     searchForm.classList.remove('active');
//     cartItem.classList.remove('active');
// }

//         const pass_field = document.querySelector('.password');
//         const show_btn = document.querySelector('.show');
//         show_btn.addEventListener('click',function(){
//             if(pass_field.type === "password"){
//                 pass_field.type = "text";
//                 pass_field.style.color = "#3498db";
//                 show_btn.textContent="HIDE";
//             }else{
//                 pass_field.type = "password";
//                 pass_field.style.color = "#222";
//                 show_btn.textContent="SHOW";
//             }

//         });














// // init Isotope
// var $grid = $('.collection-list').isotope({
//     // options
//   });
//   // filter items on button click
//   $('.filter-button-group').on( 'click', 'button', function() {
//     var filterValue = $(this).attr('data-filter');
//     resetFilterBtns();
//     $(this).addClass('active-filter-btn');
//     $grid.isotope({ filter: filterValue });
//   });
  
//   var filterBtns = $('.filter-button-group').find('button');
//   function resetFilterBtns(){
//     filterBtns.each(function(){
//       $(this).removeClass('active-filter-btn');
//     });
//   }        