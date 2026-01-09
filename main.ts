input.onButtonPressed(Button.A, function () {
	
})
basic.showLeds(`
    . # . # .
    . # . # .
    . . . . .
    # . . . #
    . # # # .
    `)
basic.forever(function () {
	
})
basic.forever(function () {
    let voeding = 0
    let knuffel = 0
    let dood = 0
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
    } else {
    	
    }
})
