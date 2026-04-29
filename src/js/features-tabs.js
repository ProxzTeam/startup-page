const tabsContainer = document.getElementById("tabs");
const previewsContainer = document.getElementById("previews");

if (tabsContainer && previewsContainer) {
  const tabs = Array.from(tabsContainer.querySelectorAll(".tab"));
  const thumbs = Array.from(previewsContainer.querySelectorAll(".thumb"));

  const setActive = (tabElement) => {
    if (!tabElement) {
      return;
    }

    const tabId = tabElement.dataset.id;
    const tabIndex = tabs.indexOf(tabElement);

    const matchingThumb =
      thumbs.find((thumb) => thumb.dataset.id === tabId) || thumbs[tabIndex];

    tabs.forEach((tab) => tab.classList.remove("active"));
    thumbs.forEach((thumb) => thumb.classList.remove("active"));

    tabElement.classList.add("active");

    if (matchingThumb) {
      matchingThumb.classList.add("active");
    }
  };

  tabsContainer.addEventListener("click", (event) => {
    const clickedTab = event.target.closest(".tab");

    if (!clickedTab || !tabsContainer.contains(clickedTab)) {
      return;
    }

    setActive(clickedTab);
  });
}
