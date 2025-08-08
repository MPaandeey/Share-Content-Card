const copyBtn = document.querySelector(".copy-btn");
const input = document.querySelector(".copy-input");

copyBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(input.value)
    .then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1500);
    })
    .catch((err) => {
      console.error("Failed to copy: ", err);
    });
});
