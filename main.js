// منع الدخول بدون تسجيل
if (!localStorage.getItem("currentUser")) {
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
// ----------------------------------------------
// ----------------------------------------------
// ----------------------------------------------
// ----------------------------------------------
// ----------------------------------------------
// ----------------------------------------------S
document.addEventListener("DOMContentLoaded", () => {
  const roles = ["Web Developer", "Software Engineer", "Full Stack Developer"];
  const roleElement = document.getElementById('role');
  let roleIndex = 0;
  let letterIndex = 0;
  let typingInterval;

  function typeRole() {
    roleElement.style.opacity = 0;

    setTimeout(() => {
      roleElement.textContent = "";
      letterIndex = 0;

      typingInterval = setInterval(() => {
        if (letterIndex < roles[roleIndex].length) {
          roleElement.textContent += roles[roleIndex].charAt(letterIndex);
          letterIndex++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length; // ✅ fix here
            typeRole();
          }, 1000);
        }
      }, 150);

      roleElement.style.opacity = 1;
    }, 500);
  }

  // Start typing
  typeRole();
});

//counter 
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  let started = false;

  const startCounting = () => {
    if (started) return;
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = Math.ceil(target / 100);
        if (count < target) {
          counter.innerText = count + increment;
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target + "+";
        }
      };
      updateCount();
    });
    started = true;
  };

  // Intersection Observer
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting();
      }
    });
  }, { threshold: 0.6 });

  // راقب أول عنصر فقط (تقدر تغير حسب رغبتك)
  const trigger = document.querySelector(".project-container-about");
  if (trigger) observer.observe(trigger);
});
//counter bar
document.addEventListener("DOMContentLoaded", () => {
  const skillBars = document.querySelectorAll(".skill-box-bar span");
  let triggered = false;

  const animateSkills = () => {
    if (triggered) return;
    skillBars.forEach(bar => {
      const percent = bar.getAttribute("data-percent");
      bar.style.width = percent;
    });
    triggered = true;
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkills();
      }
    });
  }, { threshold: 0.5 });

  const skillsSection = document.querySelector("#skills");
  if (skillsSection) observer.observe(skillsSection);
});

// Project Filter
const filterItems = document.querySelectorAll(".project-filter-list li");
const projectBoxes = document.querySelectorAll(".project-box");

filterItems.forEach(filter => {
  filter.addEventListener("click", () => {
    document.querySelector(".project-filter-list li.active")?.classList.remove("active");
    filter.classList.add("active");

    const category = filter.getAttribute("data-filter");
    document.querySelectorAll(".project-box").forEach(box => {
      const match = category === "all" || box.getAttribute("data-category") === category;
      box.style.display = match ? "block" : "none";
    });
  });
});

// Toggle More Projects
function toggleProjects() {
  const moreProjects = document.getElementById("more-projects");
  const btn = document.querySelector(".view-more-btn");

  moreProjects.classList.toggle("active");
  btn.textContent = moreProjects.classList.contains("active")
    ? "View Less Projects"
    : "View Full Project";
}
// ------------------------------------
// ------------------------------------
// ------------------------------------
// ------------------------------------
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // امنع التحويل

  const formData = new FormData(form);

  try {
    const response = await fetch("https://formspree.io/f/mjkodbno", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      status.innerHTML = "✅ تم الإرسال بنجاح، شكرًا لتواصلك معنا!";
      form.reset();
    } else {
      status.innerHTML = "❌ حصل خطأ أثناء الإرسال، حاول مرة تانية.";
    }
  } catch (error) {
    status.innerHTML = "⚠️ فيه مشكلة في الاتصال، حاول تاني بعد شوية.";
  }
});


// ------------------------------------------------
// ------------------------------------------------
// ------------------------------------------------
// ------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.querySelector(".dark-light-btn");
  const themeIcon = themeToggle.querySelector(".theme-icon");
  const htmlElement = document.documentElement;

  // التحقق من تفضيلات المستخدم
  const savedTheme = localStorage.getItem("theme") || "dark";
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

  // تطبيق الوضع الأولي
  if (savedTheme === "light" || (savedTheme === null && prefersLight)) {
    htmlElement.setAttribute("data-theme", "light");
    themeIcon.innerHTML = '<i class="fa-regular fa-moon"></i>';
  } else {
    htmlElement.setAttribute("data-theme", "dark");
    themeIcon.innerHTML = '<i class="fa-regular fa-sun"></i>';
  }

  // تبديل الوضع عند النقر
  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    htmlElement.setAttribute("data-theme", newTheme);
    themeIcon.innerHTML = newTheme === "dark"
      ? '<i class="fa-regular fa-sun"></i>'
      : '<i class="fa-regular fa-moon"></i>';

    localStorage.setItem("theme", newTheme);
  });
});

// زر الرجوع للأعلى
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
// -------------------------------------------------
// -------------------------------------------------
// -------------------------------------------------
// -------------------------------------------------

// aos animation
AOS.init();
