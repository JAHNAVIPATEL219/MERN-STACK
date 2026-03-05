function greet(name, callback) {
  callback();
  console.log(`Welcome ${name}`)
}
greet("EP", () => {
  console.log("Hello");
});