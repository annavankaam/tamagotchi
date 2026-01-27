input.onButtonPressed(Button.A, function () {
    knuffel += knuffel + 5
})
input.onButtonPressed(Button.B, function () {
    voeding += voeding + 5
})
let dood = 0
let voeding = 0
let knuffel = 0
basic.showLeds(`
    . # . # .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
loops.everyInterval(1000, function () {
    knuffel += knuffel - 1
    voeding += voeding - 1
})
basic.forever(function () {
    knuffel = 20
    voeding = 20
    dood = 0
})
basic.forever(function () {
    if (dood == 1) {
        basic.showLeds(`
            . . . . .
            # # . # #
            . . . . .
            # # # # #
            . . . . .
            `)
    }
})
basic.forever(function () {
    if (dood == 0 && (knuffel == 20 && voeding == 0)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
    } else if (dood == 0 && (knuffel < 20 && voeding == 20)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            `)
    } else if (dood == 0 && (knuffel == 20 && voeding < 20)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            `)
    } else if (dood == 0 && (voeding < 20 && knuffel < 20)) {
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            `)
    } else if (voeding == 0 && knuffel < 20) {
        basic.showLeds(`
            . . . . .
            # # . # #
            . . . . .
            # # # # #
            . . . . .
            `)
    } else if (false) {
    	
    } else {
    	
    }
})
