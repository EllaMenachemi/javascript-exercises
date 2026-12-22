const add = function(num1, num2) {
	return num1 + num2;
};

const subtract = function(num1, num2) {
  return num1 - num2;
};

const sum = function(num_arr) {
  const sum = num_arr.reduce((total, current) => total + current, 0);
	return sum;
};

const multiply = function(num_arr) {
  const multiply = num_arr.reduce((total, current) => total * current, 1);
  return multiply;
};

const power = function(base, exponent) {
	return base ** exponent;
};

const factorial = function(num1) {
  let factorial = 1;
  for (let i = num1; i > 0; i--) {
    factorial *= i;
  }
  return factorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
