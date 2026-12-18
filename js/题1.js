const selected = document.querySelector('.selected');
    const positions = {
      A: { src: 'assets/svg/1A.svg', left: '17.1%', top: '45.6%', width: '59.7%', height: '5.42%' },
      B: { src: 'assets/svg/1B.svg', left: '23.5%', top: '53.2%', width: '61.3%', height: '5.54%' },
      C: { src: 'assets/svg/1C.svg', left: '17.1%', top: '61.4%', width: '59.7%', height: '5.42%' },
      D: { src: 'assets/svg/1D.svg', left: '23.5%', top: '68.9%', width: '61.3%', height: '5.54%' }
    };

    function showChoice(choice) {
      const state = positions[choice];
      if (!state) return;
      selected.src = state.src;
      Object.assign(selected.style, {
        display: 'block',
        left: state.left,
        top: state.top,
        width: state.width,
        height: state.height
      });
      document.querySelectorAll('.choice').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
      });
      sessionStorage.setItem('question1Choice', choice);
    }

    const savedChoice = sessionStorage.getItem('question1Choice');
    if (savedChoice) showChoice(savedChoice);

    document.querySelectorAll('.choice').forEach(button => {
      button.addEventListener('click', () => {
        showChoice(button.dataset.choice);
        setTimeout(() => location.href = '题2.html', 180);
      });
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '封面.html';
    });
