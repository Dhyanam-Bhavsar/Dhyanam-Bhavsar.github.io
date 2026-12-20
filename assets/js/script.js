'use strict';



// favicon: redraw the shield in the current accent colour (set by --accent-hue in style.css)
(function () {
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  const icon = document.querySelector("link[rel='icon']");
  if (!accent || !icon) return;

  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="14" fill="#1e1e20"/>' +
    '<g fill="none" stroke="' + accent + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M32 10l18 7v15c0 12-7.5 20-18 24-10.5-4-18-12-18-24V17z"/><path d="M24.5 32.5l5 5 10-11"/></g></svg>';

  icon.href = "data:image/svg+xml," + encodeURIComponent(svg);
})();



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
  const open = sidebar.classList.contains("active");
  sidebarBtn.setAttribute("aria-expanded", open);
  sidebarBtn.querySelector("span").textContent = open ? "Hide Contacts" : "Show Contacts";
});



// project modal variables
const projectItems = document.querySelectorAll("[data-project-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalSub = document.querySelector("[data-modal-sub]");
const modalText = document.querySelector("[data-modal-text]");

let lastFocused = null;

const openModal = function () {
  modalContainer.classList.add("active");
  overlay.classList.add("active");
  document.body.classList.add("modal-open");
  modalCloseBtn.focus();
}

const closeModal = function () {
  modalContainer.classList.remove("active");
  overlay.classList.remove("active");
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

// open a project's details (content comes from the hidden block inside each project item)
for (let i = 0; i < projectItems.length; i++) {
  projectItems[i].addEventListener("click", function (event) {
    event.preventDefault();

    const item = this.closest(".project-item");
    const media = item.querySelector(".project-img img, .project-img .thumb");

    // works for the built-in thumbnails and for screenshots added as <img>
    modalImg.replaceChildren(media.cloneNode(true));
    modalTitle.textContent = item.querySelector(".project-title").textContent;
    modalSub.textContent = item.querySelector(".project-category").textContent;
    modalText.innerHTML = item.querySelector("[data-project-details]").innerHTML;

    lastFocused = this;
    openModal();
  });
}

modalCloseBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);
modalContainer.addEventListener("click", function (event) {
  if (event.target === modalContainer) closeModal();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modalContainer.classList.contains("active")) closeModal();
});



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// copy-to-clipboard buttons (contact page)
const copyBtns = document.querySelectorAll("[data-copy]");

for (let i = 0; i < copyBtns.length; i++) {
  copyBtns[i].addEventListener("click", function () {
    const btn = this;
    const label = btn.querySelector("span");
    const done = function (text) {
      label.textContent = text;
      setTimeout(function () { label.textContent = "Copy"; }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(btn.dataset.copy)
        .then(function () { done("Copied"); })
        .catch(function () { done("Select it"); });
    } else {
      done("Select it");
    }
  });
}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");
const contactEmail = "dhyanambhavsar001@gmail.com";

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// GitHub Pages has no server, so the form opens the visitor's email app with the message filled in.
// To receive messages without an email app, point the form at a service such as Formspree instead.
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!form.checkValidity()) return;

  const name = form.fullname.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const subject = "Portfolio enquiry from " + name;
  const body = message + "\n\n" + name + "\n" + email;
  const mailto = "mailto:" + contactEmail +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  formStatus.innerHTML = "";
  formStatus.append(
    "Your email app should open with this message ready to send. If it doesn't, write to ",
    Object.assign(document.createElement("a"), { href: "mailto:" + contactEmail, textContent: contactEmail }),
    "."
  );

  window.location.href = mailto;
});



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");
const pageNames = Array.from(pages, function (page) { return page.dataset.page; });

const showPage = function (name, scroll) {
  if (pageNames.indexOf(name) === -1) name = "about";

  for (let i = 0; i < pages.length; i++) {
    pages[i].classList.toggle("active", pages[i].dataset.page === name);
  }

  for (let i = 0; i < navigationLinks.length; i++) {
    const isActive = navigationLinks[i].dataset.navLink === name;
    navigationLinks[i].classList.toggle("active", isActive);
    if (isActive) navigationLinks[i].setAttribute("aria-current", "page");
    else navigationLinks[i].removeAttribute("aria-current");
  }

  if (scroll) window.scrollTo(0, 0);
}

// add event to all nav link (the page name goes in the URL hash, so links like /#projects work)
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const name = this.dataset.navLink;
    showPage(name, true);
    if (location.hash !== "#" + name) location.hash = name;
  });
}

window.addEventListener("hashchange", function () { showPage(location.hash.slice(1), true); });

showPage(location.hash.slice(1), false);
