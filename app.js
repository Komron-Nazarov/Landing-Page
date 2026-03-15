const icons_list = {
  burger: `<svg width="44" height="27" viewBox="0 0 44 27" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 0.25H44V4.66667H0V0.25ZM11 11.2917H44V15.7083H11V11.2917ZM24.75 22.3333H44V26.75H24.75V22.3333Z" fill="white"/>
</svg>
`,
  cancel: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="white" class="bi bi-x-lg" viewBox="0 0 16 16">
  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
</svg>`,
};

export default function getIcons(name) {
  return icons_list[name];
}



const burger_btn = document.querySelector("#burger_btn");
const burger_menu = document.querySelector("#burger_menu");

burger_btn.innerHTML = getIcons("burger");

burger_btn.addEventListener("click", () => {
  if (burger_menu.classList.contains("hidden")) {
    burger_menu.classList.remove("hidden");
    burger_btn.innerHTML = getIcons("cancel");
    // document.body.style.overflow = "hidden";
  } else {
    burger_menu.classList.add("hidden");
    burger_btn.innerHTML = getIcons("burger");
    // document.body.style.overflow = "auto";
  }
});

