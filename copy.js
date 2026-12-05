{
  document.querySelectorAll(".cmd button").forEach(b => {
    b.addEventListener("click", async () => {
      const code = b.previousElementSibling;
      try { await navigator.clipboard.writeText(code.textContent); b.textContent = "복사됨"; }
      catch (e) { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "선택됨"; }
      setTimeout(() => { b.textContent = "복사"; }, 1600);
    });
  });
}
