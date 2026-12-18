const selected = document.querySelector('.selected');
    const positions = {
      A: { src: 'assets/svg/4A.svg', left: '5.9%', top: '40.1%' },
      B: { src: 'assets/svg/4B.svg', left: '52.5%', top: '40.1%' },
      C: { src: 'assets/svg/4C.svg', left: '5.9%', top: '64.6%' },
      D: { src: 'assets/svg/4D.svg', left: '52.5%', top: '64.6%' }
    };

    function showChoice(choice) {
      const state = positions[choice];
      if (!state) return;
      selected.src = state.src;
      Object.assign(selected.style, {
        display: 'block', left: state.left, top: state.top,
        width: '42.13%', height: '23.15%'
      });
      document.querySelectorAll('.choice').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
      });
      sessionStorage.setItem('question4Choice', choice);
    }

    const savedChoice = sessionStorage.getItem('question4Choice');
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
        setTimeout(() => location.href = '题5.html', 440);
      });
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '题3.html';
    });
    document.querySelector('.header-back').addEventListener('click', () => {
      location.href = '题3.html';
    });
