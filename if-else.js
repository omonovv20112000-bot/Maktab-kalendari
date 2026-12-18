// console.log("Hello, World!");
let forma = false;
let kitob = false;

//forma || kitob bolsa kiradi
console.log(forma || kitob); 
let ball = 60;
let result = null;
if (ball > 0 && ball < 20) {
    result = "yomon";
} else if (ball >= 20 && ball < 50) {
    result = "qoniqarsiz";
} else if (ball >= 50 && ball < 70) {
    result = "qoniqarli";
} else {
    result = "yaxshi";
}
console.log(result);