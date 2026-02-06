const { expect } = require("chai");
const mylib = require("../mylib");

describe("mylib unit tests", function () {

  // Ajetaan ennen kaikkia testejä
  before(function () {
    console.log("Starting mylib tests...");
  });

  // Ajetaan testien jälkeen
  after(function () {
    console.log("All mylib tests completed.");
  });

  it("add() should add two numbers", function () {
    expect(mylib.add(2, 3)).to.equal(5);
  });

  it("subtract() should subtract two numbers", function () {
    expect(mylib.subtract(5, 2)).to.equal(3);
  });

  it("multiply() should multiply two numbers", function () {
    expect(mylib.multiply(4, 3)).to.equal(12);
  });

  it("divide() should divide two numbers", function () {
    expect(mylib.divide(10, 2)).to.equal(5);
  });

  it("divide() should throw error when dividing by zero", function () {
    expect(() => mylib.divide(10, 0)).to.throw("ZeroDivision");
  });

});