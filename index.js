// // async
// function uhi(val) {
//     setTimeout(
//       (e) => {
//         console.log(e);
//         console.log(val);

//       },
//       Math.floor(Math.random() * 10) * 1000,
//     );
// }
// uhi(" bsdk");

// function greet() {
//     console.log("fu")
// }
// setTimeout(greet,2000)

// callbacks
function pro(user, fb) {
  setTimeout(() => {
    console.log(user);
  }, 2000);

  fb({ usern: user });
}

pro("pooja", (e) => {
  setTimeout(() => {
    console.log(e );
  }, 2000);
});
