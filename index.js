let a;
let b;
let c;
let d;
let e;
let f;

let moyenne;

a = Number(prompt("Entrer la note a"));
console.log(a);

b = Number(prompt("Entrer la note b"));
console.log(b);

c = Number(prompt("Entrer la note c"));
console.log(c);

d = Number(prompt("Entrer la note d"));
console.log(d);

e = Number(prompt("Entrer la note e"));
console.log(e);

f = Number(prompt("Entrer la note f"));
console.log(f);

moyenne = (a + b + c + d + e + f) / 5;

console.log("La Moyenne est : ", moyenne);



if (moyenne >= 10) {
  console.log("ناجح");
} else {
  console.log("راسب");
}
switch (true) {
  case moyenne <= 12 :
    console.log("مقبول");
    break;
  case moyenne <= 14:
    console.log("جيد");
    break;
  case moyenne <= 16 :
    console.log("جيد جدا");
    break;
  case moyenne > 16:
    console.log("ممتاز");
    break;
}
