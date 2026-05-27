let score = 0
let T1 = 0
let TotalT = 0
let T0 = 0
input.onPinPressed(TouchPin.P0, function () {
    score += 1
    basic.showString("" + (score))
    basic.pause(100)
    basic.clearScreen()
    T1 = control.eventTimestamp()
})
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 4; index++) {
        basic.showString("" + (score))
        basic.pause(1000)
        basic.showString("" + (TotalT))
        basic.pause(500)
        basic.clearScreen()
    }
})
input.onPinPressed(TouchPin.P1, function () {
    score += 1
    basic.showString("" + (score))
    basic.pause(100)
    basic.clearScreen()
    T0 = control.eventTimestamp()
    TotalT = T1 - T0
})
