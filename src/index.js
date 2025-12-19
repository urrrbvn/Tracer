
let btn = document.querySelector(".saveBtn")
if (btn) {
  btn.addEventListener("click", handleClick)
}

async function handleClick() {
  try {

    const perm = await navigator.permissions.query({
      name: 'clipboard-read'
    })

    if (perm.state === 'granted' || perm.state === 'prompt') {

      const fileName = document.querySelector(".fileName").value

      const text = await navigator.clipboard.readText()
      const blob = new Blob([text], { type: "text/plain" })

      const url = URL.createObjectURL(blob)
      const linkToBlob = document.createElement('a')


      linkToBlob.href = url
      linkToBlob.download = fileName + ".txt" || "file.txt"
      document.body.appendChild(linkToBlob)
      linkToBlob.click()
      document.body.removeChild(linkToBlob)

      URL.revokeObjectURL(url)

    } else {
      alert("no perms to clipboard")
    }
  } catch (error) {
    alert("Что что ебнулось")
  }
}
