const input = document.querySelector('#nickname');
    const form = document.querySelector('#result-form');
    const error = document.querySelector('#error');
    const answerKeys = [1, 2, 3, 4, 5].map(number => `question${number}Choice`);

    if (new URLSearchParams(location.search).has('reset')) {
      [...answerKeys, 'nickname'].forEach(key => sessionStorage.removeItem(key));
    } else {
      input.value = sessionStorage.getItem('nickname') || '';
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      const nickname = input.value.trim();
      if (!nickname) {
        error.textContent = '请先输入你的名字';
        input.focus();
        return;
      }

      const answers = answerKeys.map(key => sessionStorage.getItem(key)).filter(Boolean);
      if (answers.length !== 5) {
        error.textContent = '请先完成全部五道题';
        return;
      }

      sessionStorage.setItem('nickname', nickname);
      const counts = answers.reduce((all, answer) => {
        all[answer] = (all[answer] || 0) + 1;
        return all;
      }, {});

      let result;
      if (counts.C === 5 || counts.D === 5) result = '躺平土豆';
      else if ((counts.A || 0) >= 3) result = '卷心菜菜';
      else if ((counts.B || 0) >= 3) result = '柿子';
      else if ((counts.C || 0) >= 3) result = '背锅火腿肠';
      else if ((counts.D || 0) >= 3) result = '摸鱼小黄瓜';
      else result = '冰山豆腐';

      sessionStorage.setItem('personalityResult', result);
      location.href = `${result}.html`;
    });

    input.addEventListener('input', () => {
      error.textContent = '';
    });
    document.querySelector('.previous').addEventListener('click', () => {
      location.href = '题5.html';
    });
