document.addEventListener('DOMContentLoaded', () => {
  const copyButtons = document.querySelectorAll('.copy-btn')
  const toast = document.getElementById('toast')

  copyButtons.forEach(button => {
    button.addEventListener('click', () => {
      const codeBox = button.parentElement
      const codeText = codeBox.querySelector('code').innerText

      navigator.clipboard
        .writeText(codeText)
        .then(() => {
          showToast()
        })
        .catch(err => {
          console.error('Failed to copy text: ', err)
        })
    })
  })

  function showToast() {
    toast.classList.add('show')
    setTimeout(() => {
      toast.classList.remove('show')
    }, 2500)
  }
})
