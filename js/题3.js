const selected = document.querySelector('.selected');
    const positions = {
      A: { src: 'assets/svg/3A.svg', left: '34.1%', top: '29.7%', width: '45.9%', height: '6.65%' },
      B: { src: 'assets/svg/3B.svg', left: '20.5%', top: '38.7%', width: '54.7%', height: '6.65%' },
      C: { src: 'assets/svg/3C.svg', left: '52.8%', top: '47.5%', width: '36.5%', height: '6.65%' },
      D: { src: 'assets/svg/3D.svg', left: '22.9%', top: '56.5%', width: '59.2%', height: '6.65%' }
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
      sessionStorage.setItem('question3Choice', choice);
    }

    const savedChoice = sessionStorage.getItem('question3Choice');
    if (savedChoice) showChoice(savedChoice);
    document.querySelectorAll('.choice').forEach(button => {
      button.addEventListener('click', () => {
        showChoice(button.dataset.choice);
        setTimeout(() => location.href = '题4.html', 180);
      });
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '题2.html';
    });
    document.querySelector('.header-back').addEventListener('click', () => {
      location.href = '题2.html';
    });
