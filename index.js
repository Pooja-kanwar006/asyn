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
// function pro(user, fb) {
//   setTimeout(() => {
//     console.log(user);
//   }, 2000);

//   fb({ usern: user });
// }

// pro("pooja", (e) => {
//   setTimeout(() => {
//     console.log(e );
//   }, 2000);
// });

// call back hell : basically fnc in fnc

// setTimeout(() => {
//   console.log("t1");
//   setTimeout(() => {
//     console.log("t2");
//     setTimeout(() => {
//       console.log("t3");

//       setTimeout(() => {
//         console.log("t4");
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);

// promise

// let pr =new Promise((res,rev)=>{
// setTimeout(()=>
// {let rn= Math.floor(Math.random()*10);
// if(rn>5) res("resolve "+rn);
// else rev("rejected "+rn)},2000)

// })

// pr
// .then(function(val){ console.log(val)})
// .catch(function(val){console.log(val);})

// // asyn its for better handling of .then and .catch

// async function pk()  {

// try{
// let on= await pr;
// console.log(on)
// }
//   catch(err){console.log(err);
//   }
// }
// pk()

// fethc promise based fnc hai
fetch("https://randomuser.me/api/")
  .then((rawdata) => {
    //console.log(rawdata);// you cant reach actual data from this
    return rawdata.json();
  })
  .then((data) => {
    console.log(data.results[0].name.first);
  });
