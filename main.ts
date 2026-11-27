let varl = 0
game.splash("press A")
forever(function () {
    if (controller.A.isPressed()) {
        varl += 1
        game.splash(varl)
        if (varl >= 5) {
            varl = 0
            game.splash("Restart")
        } else {
            game.splash(varl)
        }
    }
})
