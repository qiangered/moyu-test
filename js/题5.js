const selected = document.querySelector('.selected');
    const positions = {
      A: { src: 'assets/svg/5A.svg', left: '20.3%', top: '43.7%', width: '28.53%', height: '11.08%' },
      B: { src: 'assets/svg/5B.svg', left: '51.7%', top: '43.8%', width: '30.4%', height: '11.08%' },
      C: { src: 'assets/svg/5C.svg', left: '19.7%', top: '60.4%', width: '28.8%', height: '11.45%' },
      D: { src: 'assets/svg/5D.svg', left: '51.7%', top: '61.1%', width: '30.4%', height: '11.45%' }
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
      sessionStorage.setItem('question5Choice', choice);
    }

    const savedChoice = sessionStorage.getItem('question5Choice');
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
      });
    });
    document.querySelector('.view-result').addEventListener('click', () => {
      if (!sessionStorage.getItem('question5Choice')) return;
      location.href = '昵称页.html';
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '题4.html';
    });
