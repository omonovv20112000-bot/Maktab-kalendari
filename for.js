// loop - takrorlanuvchi operator
// for
for (let i = 1; i <= 10; i++) 
console.log(i);
let a = 1;
while (a <= 10) {
    console.log(a);
    a++;
}
//! do-while
    let c = 0;
   do{ 
        c++;
        console.log("DO WHILE ISHLATILADI");

    } while (c <= 5);

//do-whilega misol
let password = "9090";
let userpassword = null;
do {
    userpassword = prompt("Parolni kirit");
} while (password !== userpassword);
console.log("To'g'ri parol kiritildi");