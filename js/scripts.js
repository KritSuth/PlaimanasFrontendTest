document.querySelectorAll('.dropdown').forEach(dropdown => {

  const toggle = dropdown.querySelector('.dropdown__toggle');
  const menu = dropdown.querySelector('.dropdown__menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.stopPropagation();

      document.querySelectorAll('.dropdown').forEach(d => {
        if (d !== dropdown) d.classList.remove('open');
      });

      dropdown.classList.toggle('open');
    }
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    }
  });

  menu.addEventListener('click', (e) => {
    e.stopPropagation();
  });

});

const editorialLink = document.querySelector('.nav-editorial');
const overlay = document.querySelector('.editorial-overlay');
const editorialContent = document.querySelector('.editorial-content');

if (editorialLink && overlay && editorialContent) {

  editorialLink.addEventListener('mouseenter', () => {

    const rect = editorialLink.getBoundingClientRect();

    editorialContent.style.left = rect.left + rect.width / 2 + "px";
    editorialContent.style.top = rect.top + "px";
    editorialContent.style.transform = "translate(-50%, 0)";

    overlay.classList.add('active');
  });

  document.addEventListener('mousemove', (e) => {

    if (!overlay.classList.contains('active')) return;

    const isOnLink = editorialLink.contains(e.target);
    const isOnContent = editorialContent.contains(e.target);

    if (!isOnLink && !isOnContent) {
      overlay.classList.remove('active');
    }

  });

}

const heroLogo = document.querySelector(".hero__logo");
const hero = document.querySelector(".hero");

if (window.innerWidth > 768) {
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const shrinkDistance = 150;

    const progress = Math.min(scrollY / shrinkDistance, 1);

    const scale = 1 - progress * 0.8;

    heroLogo.style.transform =
      "translateX(-50%) scale(" + scale + ")";
  });
}

document.addEventListener('DOMContentLoaded', () => {

  const header = document.querySelector('.header');

  function setupScrollLabel(container) {

    const label = container.querySelector('.card__label');
    if (!label || !header) return;

    window.addEventListener('scroll', () => {

      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight;
      const headerHeight = header.offsetHeight;

      const triggerPoint = headerHeight;

      if (rect.top > triggerPoint) {
        label.style.transform = 'translate(-50%, -50%)';
        return;
      }

      const passed = triggerPoint - rect.top;

      const labelHeight = label.offsetHeight;
      const maxMove = (containerHeight / 2) - (labelHeight / 2);

      const move = Math.min(passed, maxMove);

      label.style.transform =
        `translate(-50%, calc(-50% + ${move}px))`;
    });
  }

  document.querySelectorAll('.card__image')
    .forEach(setupScrollLabel);

});

const collections = document.querySelectorAll('.collection__media');

collections.forEach(item => {
  const video = item.querySelector('video');

  item.addEventListener('mouseenter', () => {
    video.play();
  });

  item.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});

const faqData = {

  orders: [
    {
      question: "HOW CAN I TRACK MY ORDER?",
      answer: "Once shipped, you will receive an email with tracking information."
    },
    {
      question: "CAN I CANCEL MY ORDER?",
      answer: "Orders can be cancelled within 1 hour of purchase."
    }
  ],

  shipping: [
    {
      question: "DO YOU OFFER INTERNATIONAL SHIPPING?",
      answer: "Yes, we ship worldwide."
    },
    {
      question: "HOW LONG DOES DELIVERY TAKE?",
      answer: "Delivery typically takes 3–7 business days."
    },
      {
      question: "IS SHIPPING FREE?",
      answer: "Free shipping is available on orders over $150."
    }
  ],

  returns: [
    {
      question: "WHAT IS YOUR RETURN POLICY?",
      answer: "Items can be returned within 14 days of receipt, provided they are unworn, unwashed, and in original condition with tags attached."
    },
    {
      question: "CAN I EXCHANGE FOR A DIFFERENT SIZE?",
      answer: "Yes, exchanges are available depending on stock."
    },
    {
      question: "ARE SALE ITEMS REFUNDABLE?",
      answer: "Sale items are final sale and cannot be refunded."
    }
  ],

  sizing: [
    {
      question: "HOW DO I FIND MY SIZE?",
      answer: "Please refer to our size guide page."
    },
    {
      question: "ARE YOUR PRODUCTS TRUE TO SIZE?",
      answer: "Most items fit true to size unless stated otherwise."
    }
  ]

};

const accordion = document.getElementById("faqAccordion");

function renderFAQ(category) {

  if (!faqData[category]) return;

  accordion.classList.remove("fade-in");
  accordion.classList.add("fade-out");

  setTimeout(() => {

    accordion.innerHTML = "";

    faqData[category].forEach((item, index) => {

      const faqItem = document.createElement("div");
      faqItem.classList.add("faq__item");

      if (index === 0) {
        faqItem.classList.add("active");
      }

      faqItem.innerHTML = `
        <div class="faq__question">
          ${item.question}
          <span class="faq__icon ${index === 0 ? "rotate" : ""}">⌄</span>
        </div>
        <div class="faq__answer ${index === 0 ? "open" : ""}">
          ${item.answer}
        </div>
      `;

      accordion.appendChild(faqItem);
    });

    activateAccordion();

    const firstItem = accordion.querySelector(".faq__item.active");

    if (firstItem) {
      const firstAnswer = firstItem.querySelector(".faq__answer");
      firstAnswer.style.height = firstAnswer.scrollHeight + "px";
    }

    void accordion.offsetWidth;

    accordion.classList.remove("fade-out");
    accordion.classList.add("fade-in");

  }, 400); 
}

function activateAccordion() {
  document.querySelectorAll(".faq__question").forEach(question => {

    question.addEventListener("click", () => {

      const item = question.parentElement;
      const answer = item.querySelector(".faq__answer");
      const icon = question.querySelector(".faq__icon");

      const isActive = item.classList.contains("active");

      document.querySelectorAll(".faq__item").forEach(i => {
        i.classList.remove("active");

        const a = i.querySelector(".faq__answer");
        const ic = i.querySelector(".faq__icon");

        a.style.height = "0px";
        a.classList.remove("open");
        ic.classList.remove("rotate");
      });

      if (!isActive) {
        item.classList.add("active");
        icon.classList.add("rotate");

        answer.classList.add("open");
        answer.style.height = answer.scrollHeight + "px";
      }

    });

  });
}

const buttons = document.querySelectorAll(".faq__btn");

buttons.forEach(button => {

  button.addEventListener("click", () => {

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;
    renderFAQ(category);

  });

});

const defaultBtn = document.querySelector(".faq__btn.active");
renderFAQ(defaultBtn.dataset.category);

const menuToggleBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileClose = document.querySelector('.mobile-close');
const editorialToggleMobile = document.querySelector('.editorial-toggle');
const editorialBlockMobile = document.querySelector('.mobile-editorial');

if (menuToggleBtn && mobileMenu) {

  menuToggleBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden'; 
  });

}

if (mobileClose && mobileMenu) {

  mobileClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });

}

if (editorialToggleMobile && editorialBlockMobile) {

  editorialToggleMobile.addEventListener('click', () => {
    editorialBlockMobile.classList.toggle('active');
  });

}

