let homeScore = 0
let guestScore = 0
const GUEST_SCORE_ELE_ID = 'guest-score'
const HOME_SCORE_ELE_ID = 'home-score'
const MEDIUM_SPRING_GREEN = '#00FA9A'
const DEFAULT_COLOR = 'tomato'
let guestScoreEl = document.getElementById(GUEST_SCORE_ELE_ID)
let homeScoreEl = document.getElementById(HOME_SCORE_ELE_ID)

function plusOne(element) {
    let score = document.getElementById(element)
    if (element == GUEST_SCORE_ELE_ID) {
        guestScore++
        score.textContent = guestScore
    } else if (element == HOME_SCORE_ELE_ID) {
        homeScore++
        score.textContent = homeScore
    }
    highlightLeading()
}

function plusTwo(element) {
    let score = document.getElementById(element)
    if (element == 'guest-score') {
        guestScore += 2
        score.textContent = guestScore
    } else if (element == HOME_SCORE_ELE_ID) {
        homeScore += 2
        score.textContent = homeScore
    }
    highlightLeading()
}

function plusThree(element) {
    let score = document.getElementById(element)
    if (element == GUEST_SCORE_ELE_ID) {
        guestScore += 3
        score.textContent = guestScore
    } else if (element == HOME_SCORE_ELE_ID) {
        homeScore += 3
        score.textContent = homeScore
    }
    highlightLeading()
}

function resetGame() {
    guestScore = 0
    guestScoreEl.textContent = guestScore
    guestScoreEl.style.color = DEFAULT_COLOR
    homeScore = 0
    homeScoreEl.textContent = homeScore
    homeScoreEl.style.color = DEFAULT_COLOR
}

function highlightLeading() {
    if (homeScore > guestScore) {
        homeScoreEl.style.color = MEDIUM_SPRING_GREEN
        guestScoreEl.style.color = DEFAULT_COLOR
    } else if (homeScore < guestScore) {
        homeScoreEl.style.color = DEFAULT_COLOR
        guestScoreEl.style.color = MEDIUM_SPRING_GREEN
    } else {
        homeScoreEl.style.color = DEFAULT_COLOR
        guestScoreEl.style.color = DEFAULT_COLOR
    }
}