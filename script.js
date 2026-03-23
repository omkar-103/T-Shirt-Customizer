
    const input = document.getElementById("textInput");
    const preview = document.getElementById("previewText");

    input.addEventListener("input", () => {
      preview.textContent = input.value || "Your Text";
    });
