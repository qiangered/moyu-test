const selected = document.querySelector('.selected');
    const positions = {
      A: { src: 'assets/svg/2A.svg', left: '5.1%', top: '49.1%', width: '36.8%', height: '8.13%' },
      B: { src: 'assets/svg/2B.svg', left: '54.4%', top: '49.1%', width: '37.3%', height: '8.13%' },
      C: { src: 'assets/svg/2C.svg', left: '4.3%', top: '72.0%', width: '37.9%', height: '8.13%' },
      D: { src: 'assets/svg/2D.svg', left: '54.4%', top: '72.0%', width: '37.6%', height: '8.13%' }
    };

    function showChoice(choice) {
      const state = positions[choice];
      if (!state) return;
      selected.src = state.src;
      Object.assign(selected.style, {
        display: 'block', left: state.left, top: state.top,
        width: state.width, height: state.height
      });
      document.querySelectorAll('.choice').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
      });
      sessionStorage.setItem('question2Choice', choice);
    }

    const savedChoice = sessionStorage.getItem('question2Choice');
    if (savedChoice) showChoice(savedChoice);

    document.querySelectorAll('.choice').forEach(button => {
      button.addEventListener('click', () => {
        const choice = button.dataset.choice;
        showChoice(choice);
        const index = { A: 1, B: 2, C: 3, D: 4 }[choice];
        const art = document.querySelector(`.option-art-${index}`);
        art.classList.remove('shake');
        void art.offsetWidth;
        art.classList.add('shake');
        setTimeout(() => location.href = '题3.html', 440);
      });
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '题1.html';
    });
    document.querySelector('.header-back').addEventListener('click', () => {
      location.href = '题1.html';
    });
