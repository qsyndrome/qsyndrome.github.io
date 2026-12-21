document.addEventListener("DOMContentLoaded", function () {
  if (typeof renderMathInElement !== "function") return;

  renderMathInElement(document.body, {
    delimiters: [
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    throwOnError: false,
    macros: {
      "\\ket": "\\left|#1\\right\\rangle",
      "\\bra": "\\left\\langle#1\\right|",
      "\\braket": "\\left\\langle#1\\middle|#2\\right\\rangle",
      "\\ketbra": "\\left|#1\\right\\rangle\\!\\left\\langle#2\\right|",
      "\\mel": "\\left\\langle#1\\middle|#2\\middle|#3\\right\\rangle",
      "\\norm": "\\left\\lVert#1\\right\\rVert",
      "\\abs": "\\left\\lvert#1\\right\\rvert",
      "\\Tr": "\\operatorname{Tr}",
      "\\tr": "\\operatorname{tr}",
      "\\id": "\\mathbb{I}",
      "\\Hilb": "\\mathcal{H}",
      "\\poly": "\\operatorname{poly}",
      "\\BQP": "\\mathsf{BQP}",
      "\\QMA": "\\mathsf{QMA}",
      "\\NP": "\\mathsf{NP}",
      "\\E": "\\mathbb{E}",
      "\\C": "\\mathbb{C}",
      "\\R": "\\mathbb{R}",
      "\\Z": "\\mathbb{Z}",
      "\\F": "\\mathbb{F}",
      "\\tensor": "\\otimes"
    }
  });
});
