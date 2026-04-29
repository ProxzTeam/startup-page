const persistKey = "dark-mode";

const getInitialTheme = () => {
  try {
    return JSON.parse(localStorage.getItem(persistKey) || "false");
  } catch {
    return false;
  }
};

const input = document.getElementById("dark-mode");
const body = document.body;

if (input && body) {
  const applyTheme = (isDark) => {
    if (isDark) {
      body.classList.add("dark");
    } else {
      body.classList.remove("dark");
    }

    const sun = document.querySelector(".dark-mode .sol");
    const moon = document.querySelector(".dark-mode .luna");

    if (sun && moon) {
      sun.classList.toggle("active", !isDark);
      moon.classList.toggle("active", isDark);
    }
  };

  const initialValue = getInitialTheme();
  input.checked = initialValue;
  applyTheme(initialValue);

  input.addEventListener("change", () => {
    const nextValue = input.checked;
    localStorage.setItem(persistKey, JSON.stringify(nextValue));
    applyTheme(nextValue);
  });
}
