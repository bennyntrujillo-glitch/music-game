info.onScore(100, function () {
    game.gameOver(true)
    animation.runMovementAnimation(
    mp.getPlayerSprite(mp.playerSelector(mp.PlayerNumber.Two)),
    "C5 B - G F A D - ",
    1000,
    true
    )
})
game.onUpdate(function () {
    scene.setBackgroundColor(1)
})
