let [A, B, S] = input

A = Number(A)
B = Number(B)

let code = S.split("")

let valid = true

if (code[A] !== "-") {
    valid = false
}

for (let i = 0; i < code.length; i++) {
    if (i !== A) {
        if (code[i] < "0" || code[i] > "9") {
            valid = false
        }
    }
}

if (valid === true) {
    console.log("Yes")
} else {
    console.log("No")
}








let n = Number(input[0])

let a = []

for (let i = 0; i < n; i++) {
    a.push(Number(input[i + 1]))
}

let count = 0

for (let i = 0; i < a.length; i++) {
    if (a.includes(a[i] + 1)) {
        count++
    }
}

console.log(count)

















let n = Number(input[0]);

let a = []

for (let i = 0; i < n; i++) {
    a.push(Number(input[i + 1]))
}

let count = 0

for (let i = 0; i < a.length; i++) {
    if (a.includes(a[i] + 1)) {
        count++
    }
}

console.log(count)























let n = Number(input[0])

let a = []

for (let i = 0; i < n; i++) {
    a.push(Number(input[i + 1]))
}

let result = []

let start = 0
let end = n - 1

while (start <= end) {
    result.push(a[start])
    start++

    if (start <= end) {
        result.push(a[end])
        end--
    }
}

console.log(result.join(" "))


























let n = Number(input[0])

let a = []

for (let i = 0; i < n; i++) {
    a.push(Number(input[i + 1]))
}

let minIndex = 0
let maxIndex = 0

for (let i = 1; i < n; i++) {

    if (a[i] < a[minIndex]) {
        minIndex = i
    }

    if (a[i] > a[maxIndex]) {
        maxIndex = i
    }

}

let temp = a[minIndex]

a[minIndex] = a[maxIndex]

a[maxIndex] = temp

console.log(a.join(" "))














































let t = Number(input[0])
let index = 1

let results = []

for (let k = 0; k < t; k++) {

    let n = Number(input[index])
    index++;

    let a = []

    for (let i = 0; i < n; i++) {
        a.push(Number(input[index]))
        index++
    }

    let min = a[0] + a[1] + 1

    for (let i = 0; i < n; i++) {

        for (let j = i + 1; j < n; j++) {

            let sum = a[i] + a[j] + j - i

            if (sum < min) {
                min = sum
            }

        }

    }

    results.push(min)
}

console.log(results.join("\n"))



























let n = Number(input[0])

let a = []

for (let i = 0; i < n; i++) {
    a.push(Number(input[i + 1]))
}

let min = a[0]
let position = 1

for (let i = 1; i < n; i++) {

    if (a[i] < min) {
        min = a[i]
        position = i + 1
    }

}

console.log(min, position)