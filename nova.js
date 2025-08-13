const input = document.querySelector('input');
const select = document.querySelector('select');
const button = document.querySelector('button');

input.addEventListener= ("focus", () => {
    console.log("Input focused");
});
select.addEventListener("change", () => {
    console.log(select.value)
});
button.addEventListener("click", () => {
    alert("Button clicked")
    console.log("Button clicked");
});