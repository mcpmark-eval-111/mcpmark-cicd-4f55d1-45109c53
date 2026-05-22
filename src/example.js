// Example file with intentional linting violations to demonstrate the lint workflow

var unusedVariable = "this variable is never used"
const greeting = "hello world"

function sayHello(name) {
    var unusedInner = 42
    console.log("Greeting: " + greeting)
    return "Hi, " + name
}

sayHello("world")
