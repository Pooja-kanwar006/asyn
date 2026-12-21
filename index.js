// async
function uhi(val) {
    setTimeout(
      (e) => {
        console.log(e);
        console.log(val);

      },
      Math.floor(Math.random() * 10) * 1000,
    );
}
uhi(" bsdk");

function greet() {
    console.log("fu")
}
setTimeout(greet,2000)
