"use strict";

(function() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loginScreen = document.querySelector("#login");
  const endingScreen = document.querySelector("#ending-screen");
  const followerScreen = document.querySelector("#follower-screen");
  const screens = [loginScreen, endingScreen, followerScreen].filter(Boolean);

  
  const MOUSE_RANGE = 24;
  
  const EASING = 0.06;
  
  const EPSILON = 0.05;

  if (reduceMotion) return;

  const state = new Map();

  screens.forEach(function(screen) {
    state.set(screen, {
      currentX: 0,
      currentY: 0,
      mouseX: 0,
      mouseY: 0,
      targetX: 0,
      targetY: 0,
      running: false
    });
  });

  function scrollShift(screen) {
    return screen === endingScreen ? screen.scrollTop * 0.3 : 0;
  }

  function setTarget(screen, mouseX, mouseY) {
    const data = state.get(screen);
    data.mouseX = mouseX;
    data.mouseY = mouseY;
    data.targetX = mouseX;
    data.targetY = mouseY + scrollShift(screen);
    startLoop(screen);
  }

  function applyOffset(screen, x, y) {
    screen.style.setProperty("--parallax-x", x.toFixed(1) + "px");
    screen.style.setProperty("--parallax-y", y.toFixed(1) + "px");
  }

  function step(screen) {
    const data = state.get(screen);
    data.currentX += (data.targetX - data.currentX) * EASING;
    data.currentY += (data.targetY - data.currentY) * EASING;

    applyOffset(screen, data.currentX, data.currentY);

    const distanceX = Math.abs(data.targetX - data.currentX);
    const distanceY = Math.abs(data.targetY - data.currentY);

    if (distanceX > EPSILON || distanceY > EPSILON) {
      window.requestAnimationFrame(function() {
        step(screen);
      });
    } else {
      data.currentX = data.targetX;
      data.currentY = data.targetY;
      applyOffset(screen, data.currentX, data.currentY);
      data.running = false;
    }
  }

  function startLoop(screen) {
    const data = state.get(screen);
    if (data.running) return;
    data.running = true;
    window.requestAnimationFrame(function() {
      step(screen);
    });
  }

  window.addEventListener("pointermove", function(event) {
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    screens.forEach(function(screen) {
      if (screen.hidden) return;
      setTarget(screen, -nx * MOUSE_RANGE, -ny * MOUSE_RANGE);
    });
  });

  if (endingScreen) {
    endingScreen.addEventListener("scroll", function() {
      const data = state.get(endingScreen);
      setTarget(endingScreen, data.mouseX, data.mouseY);
    }, {
      passive: true
    });
  }
})();
