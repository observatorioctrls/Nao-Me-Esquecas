(() => {
  const button = document.getElementById('music-toggle');
  const frame = document.getElementById('music-player');
  const playIcon = document.getElementById('music-play-icon');
  const pauseIcon = document.getElementById('music-pause-icon');

  if (!window.SC || !window.SC.Widget) {
    button.title = document.documentElement.lang === 'en' ? 'Could not load music' : 'Não foi possível carregar a música';
    return;
  }

  const originalUrl = new URL(frame.src);
  const originalTrack = originalUrl.searchParams.get('url');
  const dayFourTrack = 'https://soundcloud.com/gabi-320623885/andriig-sad-sad-music-566795';
  const daySevenTrack = 'https://soundcloud.com/gabi-320623885/andriig-sad-sad-music-487223';
  const maxVolume = 20;
  const fadeDuration = 8000;

  
  originalUrl.searchParams.set('single_active', 'false');
  originalUrl.searchParams.set('auto_play', 'false');
  frame.src = originalUrl.toString();
  const secondFrame = frame.cloneNode(false);
  secondFrame.id = 'music-player-next';
  secondFrame.title = 'Música de fundo: próxima faixa';
  frame.after(secondFrame);

  const players = [frame, secondFrame].map(element => ({
    widget: window.SC.Widget(element),
    ready: false,
    track: originalTrack,
    volume: 0
  }));
  let active = players[0];
  let incoming = null;
  let requestedDay = Number(document.documentElement.dataset.musicDay || 1);
  let desiredTrack = trackForDay(requestedDay);
  let playing = false;
  let fadeTimer;
  let changeId = 0;

  function trackForDay(day) {
    return day >= 7 ? daySevenTrack : day >= 4 ? dayFourTrack : originalTrack;
  }

  function setVolume(player, volume) {
    player.volume = Math.round(volume);
    player.widget.setVolume(player.volume);
  }

  function updateButton(isPlaying) {
    playing = isPlaying;
    playIcon.style.display = isPlaying ? 'none' : 'block';
    pauseIcon.style.display = isPlaying ? 'block' : 'none';
    const label = document.documentElement.lang === 'en'
      ? (isPlaying ? 'Pause music' : 'Play music')
      : (isPlaying ? 'Pausar música' : 'Iniciar música');
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(isPlaying));
    button.title = label;
  }

  function crossfade(from, to) {
    clearInterval(fadeTimer);
    const startVolume = from.volume;
    const began = Date.now();
    fadeTimer = setInterval(() => {
      const progress = Math.min(1, (Date.now() - began) / fadeDuration);
      
      
      const fadeOut = Math.min(1, progress / 0.65);
      const fadeIn = Math.max(0, (progress - 0.45) / 0.55);
      setVolume(from, startVolume * Math.cos(fadeOut * Math.PI / 2));
      setVolume(to, maxVolume * Math.sin(fadeIn * Math.PI / 2));
      if (progress === 1) {
        clearInterval(fadeTimer);
        from.widget.pause();
        incoming = null;
        if (desiredTrack !== active.track) selectTrack(requestedDay);
      }
    }, 80);
  }

  function selectTrack(day, restart = false) {
    requestedDay = day;
    desiredTrack = trackForDay(day);
    if (!active.ready || !desiredTrack) return;

    
    if (incoming) {
      if (desiredTrack === active.track && restart) active.widget.seekTo(0);
      return;
    }
    if (desiredTrack === active.track) {
      if (restart) active.widget.seekTo(0);
      return;
    }

    const next = players.find(player => player !== active);
    if (!next.ready) return;
    const thisChange = ++changeId;
    const track = desiredTrack;
    incoming = next;
    setVolume(next, 0);
    next.widget.load(track, {
      auto_play: false,
      single_active: false,
      callback: () => {
        if (thisChange !== changeId) return;
        next.track = track;
        setVolume(next, 0);
        if (!playing) {
          active.widget.pause();
          active = next;
          incoming = null;
          setVolume(active, maxVolume);
          if (desiredTrack !== active.track) selectTrack(requestedDay);
          return;
        }
        
        next.widget.play();
      }
    });
  }

  players.forEach(player => {
    player.widget.bind(window.SC.Widget.Events.READY, () => {
      if (player.ready) return;
      player.ready = true;
      setVolume(player, player === active ? maxVolume : 0);
      if (player === players[0]) {
        button.disabled = false;
        button.title = document.documentElement.lang === 'en' ? 'Play music' : 'Iniciar música';
        if (desiredTrack === originalTrack) player.widget.play();
      }
      selectTrack(requestedDay);
    });
    player.widget.bind(window.SC.Widget.Events.PLAY, () => {
      if (player === incoming && player !== active) {
        if (!playing) {
          player.widget.pause();
          return;
        }
        const previous = active;
        active = player;
        crossfade(previous, player);
      } else if (player === active && !incoming) {
        updateButton(true);
      }
    });
    player.widget.bind(window.SC.Widget.Events.PAUSE, () => {
      if (player !== active || incoming) return;
      
      
      if (playing) {
        setTimeout(() => {
          if (playing && player === active && !incoming) player.widget.play();
        }, 400);
        return;
      }
      updateButton(false);
    });
    player.widget.bind(window.SC.Widget.Events.FINISH, () => {
      if (player === active && playing) {
        player.widget.seekTo(0);
        player.widget.play();
      }
    });
  });

  window.addEventListener('feed-day-change', event => selectTrack(event.detail.day, event.detail.restart));
  button.addEventListener('click', () => {
    if (playing) {
      updateButton(false);
      if (incoming && incoming === active) {
        clearInterval(fadeTimer);
        players.forEach(player => player.widget.pause());
        incoming = null;
        setVolume(active, maxVolume);
        selectTrack(requestedDay);
      } else {
        active.widget.pause();
        if (incoming) incoming.widget.pause();
      }
    } else {
      updateButton(true);
      active.widget.play();
      if (incoming && incoming !== active && incoming.track === desiredTrack) incoming.widget.play();
      else if (!incoming) selectTrack(requestedDay);
    }
  });
})();
