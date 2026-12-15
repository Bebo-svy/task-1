let n = Number(prompt())
for (let i = 1; i <= n; i++)
    if (n % i === 0) 
        console.log(i)
       





let a = Number(prompt())
let b = Number(prompt())

let gcd = 1

for (let i = 1; i <= a && i <= b; i++) {
    if (a % i === 0 && b % i === 0) {
        gcd = i
    }
}

console.log(gcd)













let g = Number(prompt())

let x = 1

for (let i = 1; i <= g; i++) {
    console.log(x + " " + (x + 1) + " " + (x + 2) + " PUM")
    x += 4
}
















let k = 4
let y = 10
let sum = 0

for (let i = k + 1; i < y; i++) {
    if (i % 2 !== 0) {
        sum += i
    }
}

console.log(sum)