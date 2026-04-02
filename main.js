// 表单提交处理
function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const model = document.getElementById('model').value;
  const city = document.getElementById('city').value.trim();

  if (!name || !phone || !model || !city) {
    alert('请填写所有必填项');
    return;
  }

  const phoneRegex = /^1[3-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    alert('请输入正确的手机号码');
    return;
  }

  const modelNames = {
    'model-s': 'Model S',
    'model-3': 'Model 3',
    'model-x': 'Model X',
    'model-y': 'Model Y'
  };

  alert(`感谢您的预订！\n\n姓名：${name}\n车型：${modelNames[model]}\n城市：${city}\n\n我们的销售顾问将尽快与您联系。`);
  event.target.reset();
}

// 导航栏滚动效果
const navbar = document.querySelector('.navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 100) {
    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }

  lastScrollY = currentScrollY;
});

// 滚动动画 - Intersection Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  // 观察需要动画的元素
  const animateElements = document.querySelectorAll(
    '.model-card, .feature-card, .specs-table, .order-content'
  );

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });

  // 为 model-card 和 feature-card 添加延迟
  document.querySelectorAll('.models-grid, .features-grid').forEach(grid => {
    const children = grid.children;
    Array.from(children).forEach((child, index) => {
      child.style.transitionDelay = `${index * 0.1}s`;
    });
  });
});

// 添加动画类的样式
const style = document.createElement('style');
style.textContent = `
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);
