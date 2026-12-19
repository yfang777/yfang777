for (const element of document.querySelectorAll('article .math')) {
  katex.render(element.textContent.trim(), element, {
    displayMode: element.tagName === 'DIV',
    throwOnError: false,
    errorColor: '#555',
  })
}
