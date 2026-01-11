const addToCart = document.getElementById("addToCart");
const singleSub = document.getElementById("singleSub");
const doubleSub = document.getElementById("doubleSub");

document.querySelectorAll("input").forEach(el =>
  el.addEventListener("change", () => {
    const f = document.querySelector("input[name=fragrance]:checked")?.value;
    const p = document.querySelector("input[name=purchase]:checked")?.value;

    singleSub.classList.toggle("active", p === "single");
    doubleSub.classList.toggle("active", p === "double");

    if (f && p) addToCart.href = `https://example.com/${f}-${p}`;
  })
);
