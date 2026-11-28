
// ЭТАП 10: Переключение вкладок в Explore More
const tabButtons = document.querySelectorAll(".tabs__btn");
const galleryItems = document.querySelectorAll(".gallery__item");
 
function applyFilter(filter) {
  galleryItems.forEach((item) => {
    const categories = item.dataset.category.split(" ");
    item.classList.toggle("is-hidden", !categories.includes(filter));
  });
}
 
tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("tabs__btn--active"));
    button.classList.add("tabs__btn--active");
    applyFilter(button.dataset.filter);
  });
});
 
// Показываем активную вкладку при загрузке страницы
const activeTab = document.querySelector(".tabs__btn--active");
if (activeTab) applyFilter(activeTab.dataset.filter);