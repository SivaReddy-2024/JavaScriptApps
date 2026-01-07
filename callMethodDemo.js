// call methods in JS
const productInfo = {
  productDetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pid: 1001,
  pname: "samsung",
};
console.log(productInfo.productDetails.call(product, 4, 10000));
