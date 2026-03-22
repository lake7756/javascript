// Requirements:
// it should create a new array.
// it should accept a function to be executed on each element and this to use inside the callback.
// the returned value of the function execute over each element, should be used for that element in the array.
// should not affect the original array.
// no processing over empty elements.
Array.prototype.mapPollyfill = function (fn, thisCallback) {
  const newArr = [];
  for (let i = 0; i < this.length; i++) {
    // if i is empty, so not in the array.
    // in checks if a property exists in an object.
    if (i in this) {
      newArr[i] = fn.call(thisCallback, this[i], i, this);
    }
  }
  return newArr;
};
let arr = [1, , 2, 3];
let mappedarray = arr.mapPollyfill(function (elem) {
  return elem * 2;
});
console.log(mappedarray);
