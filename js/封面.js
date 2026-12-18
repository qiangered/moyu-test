const nextLink = document.querySelector('.next-link');
    const arrow = document.querySelector('.arrow-object');
    nextLink.addEventListener('click', event => {
      event.preventDefault();
      arrow.classList.add('hit');
      setTimeout(() => location.href = nextLink.href, 240);
    });
