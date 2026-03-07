// ===== Progress Bar =====
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Reveal Animation =====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections with reveal class
const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach(element => {
    observer.observe(element);
});

// ===== Active Navigation Link =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`nav ul a[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('nav ul a').forEach(link => {
                link.style.color = '';
            });
            navLink.style.color = '#B4B4B8';
        }
    });
});

// ===== Language Switch =====
const translations = {
    tr: {
        navServices: 'Hizmetler',
        navAbout: 'Hakkımızda',
        navContact: 'İletişim',
        heroBadge: "Ankara'nın En İyi Keratin Merkezi",
        heroTitle: 'Saçlarınıza',
        heroTitleHighlight: 'Lüks Dokunuş',
        heroDesc: "88 Studio Keratin Ankara'da profesyonel saç bakımı ve keratin uygulamaları ile saçlarınızı yeniden keşfedin. Uzman ekibimiz ve premium ürünlerimizle size özel hizmet sunuyoruz.",
        heroBtn1: 'Hemen Randevu Al',
        heroBtn2: 'Hizmetlerimiz',
        stat1: 'Yıl Deneyim',
        stat2: 'Mutlu Müşteri',
        stat3: 'Memnuniyet',
        // Features strip
        features1Title: 'Premium Ürünler',
        features1Text: 'En kaliteli ve doğal ürünlerle hizmet',
        features2Title: 'Uzman Ekip',
        features2Text: 'Alanında deneyimli profesyoneller',
        features3Title: 'Hızlı Sonuç',
        features3Text: 'Etkili ve kalıcı çözümler',
        features4Title: 'Müşteri Memnuniyeti',
        features4Text: '%100 memnuniyet garantisi',
        // Services section
        servicesSectionLabel: 'Hizmetlerimiz',
        servicesSectionTitle: 'Premium Saç Bakım Çözümleri',
        servicesSectionDesc: 'Uzman ekibimiz ve son teknoloji ekipmanlarımızla size özel bakım deneyimi sunuyoruz',
        services1Title: 'Keratin Bakımı',
        services1Text: 'Saçlarınıza ipeksi yumuşaklık ve parlak görünüm kazandıran profesyonel keratin uygulaması',
        services2Title: 'Saç Botoksu',
        services2Text: 'Yıpranmış saçlarınızı derinlemesine onaran ve yenileyen botoks tedavisi',
        services3Title: 'Soğuk Onarım',
        services3Text: 'Isı kullanmadan saç tellerinizi güçlendiren ve canlandıran yenilikçi tedavi',
        services4Title: 'Saç Ekimi',
        services4Text: 'Modern tekniklerle doğal görünümlü ve kalıcı saç ekimi çözümleri',
        servicesLink: 'Bilgi Al',
        // Why choose us
        whySectionLabel: 'Neden Biz?',
        whySectionTitle: "Elegance Beauty'yi Tercih Etmeniz İçin Sebepler",
        why1Title: 'Güvenilir Hizmet',
        why1Text: 'Sertifikalı uzmanlar ve hijyenik ortamda güvenle hizmet alın',
        why2Title: 'Uygun Fiyat',
        why2Text: 'Kaliteli hizmeti en uygun fiyatlarla sunuyoruz',
        why3Title: 'Hızlı Randevu',
        why3Text: 'WhatsApp üzerinden anında randevu alın, beklemeden hizmet',
        why4Title: 'Müşteri Memnuniyeti',
        why4Text: '100% müşteri memnuniyeti ile hizmet kalitemizi kanıtlıyoruz',
        // About
        aboutSectionLabel: 'Hakkımızda',
        aboutTitleFirst: "Ankara'nın En Güvenilir",
        aboutTitleHighlight: 'Keratin Merkezi',
        aboutDescription: '88 Studio Keratin Ankara olarak, saç bakımı ve keratin uygulamalarında uzmanlaşmış ekibimizle hizmet veriyoruz. Her müşterimize özel, kişiselleştirilmiş bakım programları oluşturarak, saçlarınızın sağlığını ve güzelliğini koruyoruz.',
        aboutFeature1Title: 'Uzman Ekip',
        aboutFeature1Text: 'Alanında deneyimli ve sertifikalı profesyoneller',
        aboutFeature2Title: 'Premium Ürünler',
        aboutFeature2Text: 'Dünya standartlarında kaliteli ve doğal ürünler',
        aboutFeature3Title: 'Hızlı Sonuç',
        aboutFeature3Text: 'Etkili tedaviler ile kalıcı ve görünür sonuçlar',
        aboutStat1: 'Mutlu Müşteri',
        aboutStat2: 'Memnuniyet',
        aboutStat3: 'Uzman Ekip',
        aboutButton: 'Bizi Tanıyın',
        // Testimonials
        testimonialsSectionLabel: 'Müşteri Yorumları',
        testimonialsSectionTitle: 'Müşterilerimiz Ne Diyor?',
        testimonial1Text: '\"Keratin bakımı sonrası saçlarım inanılmaz yumuşak ve parlak oldu. Uzman ekip ve kaliteli hizmet için teşekkürler!\"',
        testimonial1Service: 'Keratin Bakımı',
        testimonial2Text: '\"Saç botoksu uygulaması harika sonuç verdi. Yıllardır aradığım çözümü burada buldum. Kesinlikle tavsiye ederim.\"',
        testimonial2Service: 'Saç Botoksu',
        testimonial3Text: '\"Profesyonel yaklaşım ve hijyenik ortam. Saç ekimi işlemim çok başarılı geçti. Sonuçtan son derece memnunum.\"',
        testimonial3Service: 'Saç Ekimi',
        // CTA
        ctaTitle: 'Güzelliğinize Değer Katmaya Hazır mısınız?',
        ctaText: 'Uzman ekibimizle tanışın ve size özel bakım programınızı oluşturalım',
        ctaButton: 'WhatsApp ile Hemen İletişime Geç',
        // Footer
        footerDesc: "Ankara'nın güvenilir saç bakım ve keratin merkezi.",
        footerQuickLinksTitle: 'Hızlı Linkler',
        footerQuick1: 'Hizmetler',
        footerQuick2: 'Hakkımızda',
        footerQuick3: 'Yorumlar',
        footerContactTitle: 'İletişim',
        footerCity: 'İstanbul, Türkiye',
        footerPhone: '+90 (531) 728 56 23',
        footerEmail: 'info@elegancebeauty.com',
        footerBottom1: '© 2026 88 Studio Keratin Ankara. Tüm hakları saklıdır.',
        footerBottom2: 'Tasarım & Geliştirme'
    },
    en: {
        navServices: 'Services',
        navAbout: 'About',
        navContact: 'Contact',
        heroBadge: "Ankara's Best Keratin Center",
        heroTitle: 'Luxury Touch',
        heroTitleHighlight: 'For Your Hair',
        heroDesc: "Rediscover your hair with professional hair care and keratin applications at 88 Studio Keratin Ankara. We offer personalized service with our expert team and premium products.",
        heroBtn1: 'Book Now',
        heroBtn2: 'Our Services',
        stat1: 'Years Experience',
        stat2: 'Happy Clients',
        stat3: 'Satisfaction',
        // Features strip
        features1Title: 'Premium Products',
        features1Text: 'Service with the highest quality and natural products',
        features2Title: 'Expert Team',
        features2Text: 'Professionals experienced in their field',
        features3Title: 'Fast Results',
        features3Text: 'Effective and long-lasting solutions',
        features4Title: 'Customer Satisfaction',
        features4Text: '100% satisfaction guarantee',
        // Services section
        servicesSectionLabel: 'Our Services',
        servicesSectionTitle: 'Premium Hair Care Solutions',
        servicesSectionDesc: 'We offer a personalized care experience with our expert team and state-of-the-art equipment.',
        services1Title: 'Keratin Treatment',
        services1Text: 'Professional keratin application that gives your hair silky softness and shine',
        services2Title: 'Hair Botox',
        services2Text: 'Botox treatment that deeply repairs and renews damaged hair',
        services3Title: 'Cold Repair',
        services3Text: 'Innovative treatment that strengthens and revitalizes hair strands without heat',
        services4Title: 'Hair Transplant',
        services4Text: 'Modern techniques for natural-looking and permanent hair transplant solutions',
        servicesLink: 'Get Info',
        // Why choose us
        whySectionLabel: 'Why Us?',
        whySectionTitle: 'Reasons to Choose Elegance Beauty',
        why1Title: 'Reliable Service',
        why1Text: 'Receive service with certified experts in a hygienic environment',
        why2Title: 'Affordable Prices',
        why2Text: 'We offer quality service at the most affordable prices',
        why3Title: 'Fast Appointment',
        why3Text: 'Get instant appointments via WhatsApp, no waiting',
        why4Title: 'Customer Satisfaction',
        why4Text: 'We prove our service quality with 100% customer satisfaction',
        // About
        aboutSectionLabel: 'About',
        aboutTitleFirst: "Ankara's Most Trusted",
        aboutTitleHighlight: 'Keratin Center',
        aboutDescription: 'As 88 Studio Keratin Ankara, we serve with our team specialized in hair care and keratin applications. We create personalized care programs for each client to protect the health and beauty of your hair.',
        aboutFeature1Title: 'Expert Team',
        aboutFeature1Text: 'Professionals who are experienced and certified in their field',
        aboutFeature2Title: 'Premium Products',
        aboutFeature2Text: 'High-quality and natural products at world standards',
        aboutFeature3Title: 'Fast Results',
        aboutFeature3Text: 'Effective treatments with permanent and visible results',
        aboutStat1: 'Happy Clients',
        aboutStat2: 'Satisfaction',
        aboutStat3: 'Expert Team',
        aboutButton: 'Get to Know Us',
        // Testimonials
        testimonialsSectionLabel: 'Testimonials',
        testimonialsSectionTitle: 'What Our Clients Say',
        testimonial1Text: '"After the keratin treatment, my hair became incredibly soft and shiny. Thank you for the expert team and quality service!"',
        testimonial1Service: 'Keratin Treatment',
        testimonial2Text: '"The hair botox treatment gave amazing results. I found the solution I was looking for for years here. Highly recommended."',
        testimonial2Service: 'Hair Botox',
        testimonial3Text: '"Professional approach and hygienic environment. My hair transplant procedure was very successful. I am extremely satisfied with the result."',
        testimonial3Service: 'Hair Transplant',
        // CTA
        ctaTitle: 'Ready to Add Value to Your Beauty?',
        ctaText: 'Meet our expert team and let us create your personalized care program',
        ctaButton: 'Contact via WhatsApp Now',
        // Footer
        footerDesc: "Ankara's trusted hair care and keratin center.",
        footerQuickLinksTitle: 'Quick Links',
        footerQuick1: 'Services',
        footerQuick2: 'About',
        footerQuick3: 'Reviews',
        footerContactTitle: 'Contact',
        footerCity: 'Istanbul, Turkey',
        footerPhone: '+90 (531) 728 56 23',
        footerEmail: 'info@elegancebeauty.com',
        footerBottom1: '© 2026 88 Studio Keratin Ankara. All rights reserved.',
        footerBottom2: 'Design & Development'
    },
    ru: {
        navServices: 'Услуги',
        navAbout: 'О нас',
        navContact: 'Контакты',
        heroBadge: 'Лучший кератиновый центр Анкары',
        heroTitle: 'Роскошный уход',
        heroTitleHighlight: 'для ваших волос',
        heroDesc: 'Откройте для себя свои волосы заново с профессиональным уходом и кератиновыми процедурами в 88 Studio Keratin Ankara. Мы предлагаем персонализированный сервис с нашей командой экспертов и премиальными продуктами.',
        heroBtn1: 'Записаться',
        heroBtn2: 'Наши услуги',
        stat1: 'Лет опыта',
        stat2: 'Довольных клиентов',
        stat3: 'Удовлетворенность',
        // Features strip
        features1Title: 'Премиум-продукты',
        features1Text: 'Обслуживание с использованием самых качественных и натуральных средств',
        features2Title: 'Экспертная команда',
        features2Text: 'Профессионалы с большим опытом работы',
        features3Title: 'Быстрый результат',
        features3Text: 'Эффективные и долгосрочные решения',
        features4Title: 'Удовлетворенность клиентов',
        features4Text: 'Гарантия 100% удовлетворенности',
        // Services section
        servicesSectionLabel: 'Наши услуги',
        servicesSectionTitle: 'Премиальные решения по уходу за волосами',
        servicesSectionDesc: 'Мы предлагаем индивидуальный опыт ухода с нашей экспертной командой и современным оборудованием.',
        services1Title: 'Кератиновое выпрямление',
        services1Text: 'Профессиональная кератиновая процедура, придающая волосам шелковистую мягкость и блеск',
        services2Title: 'Ботокс для волос',
        services2Text: 'Процедура ботокса, глубоко восстанавливающая и обновляющая повреждённые волосы',
        services3Title: 'Холодное восстановление',
        services3Text: 'Инновационное лечение, укрепляющее и оживляющее волосы без использования тепла',
        services4Title: 'Пересадка волос',
        services4Text: 'Современные методы для естественного и стойкого результата пересадки волос',
        servicesLink: 'Узнать больше',
        // Why choose us
        whySectionLabel: 'Почему мы?',
        whySectionTitle: 'Почему выбирают Elegance Beauty',
        why1Title: 'Надёжный сервис',
        why1Text: 'Обслуживание сертифицированными специалистами в гигиеничных условиях',
        why2Title: 'Доступные цены',
        why2Text: 'Мы предлагаем высокое качество по выгодным ценам',
        why3Title: 'Быстрая запись',
        why3Text: 'Мгновенная запись через WhatsApp, без ожидания',
        why4Title: 'Удовлетворённость клиентов',
        why4Text: 'Мы доказываем качество сервиса 100% удовлетворённостью клиентов',
        // About
        aboutSectionLabel: 'О нас',
        aboutTitleFirst: 'Самый надёжный в Анкаре',
        aboutTitleHighlight: 'кератиновый центр',
        aboutDescription: '88 Studio Keratin Ankara специализируется на уходе за волосами и кератиновых процедурах. Мы создаём индивидуальные программы ухода, чтобы сохранить здоровье и красоту ваших волос.',
        aboutFeature1Title: 'Экспертная команда',
        aboutFeature1Text: 'Опытные и сертифицированные специалисты',
        aboutFeature2Title: 'Премиум-продукты',
        aboutFeature2Text: 'Высококачественные и натуральные продукты мирового уровня',
        aboutFeature3Title: 'Быстрый результат',
        aboutFeature3Text: 'Эффективные процедуры с заметным и стойким результатом',
        aboutStat1: 'Довольных клиентов',
        aboutStat2: 'Удовлетворённость',
        aboutStat3: 'Экспертов в команде',
        aboutButton: 'Узнать о нас',
        // Testimonials
        testimonialsSectionLabel: 'Отзывы клиентов',
        testimonialsSectionTitle: 'Что говорят наши клиенты',
        testimonial1Text: '"После кератинового выпрямления мои волосы стали невероятно мягкими и блестящими. Спасибо за профессиональную команду и высокое качество услуг!"',
        testimonial1Service: 'Кератиновое выпрямление',
        testimonial2Text: '"Процедура ботокса для волос дала потрясающий результат. Я нашла здесь решение, которое искала годами. Очень рекомендую."',
        testimonial2Service: 'Ботокс для волос',
        testimonial3Text: '"Профессиональный подход и гигиеничная обстановка. Пересадка волос прошла очень успешно. Я полностью доволен результатом."',
        testimonial3Service: 'Пересадка волос',
        // CTA
        ctaTitle: 'Готовы подчеркнуть свою красоту?',
        ctaText: 'Познакомьтесь с нашей экспертной командой, и мы создадим для вас индивидуальную программу ухода',
        ctaButton: 'Связаться в WhatsApp',
        // Footer
        footerDesc: 'Надёжный центр по уходу за волосами и кератиновым процедурам в Анкаре.',
        footerQuickLinksTitle: 'Быстрые ссылки',
        footerQuick1: 'Услуги',
        footerQuick2: 'О нас',
        footerQuick3: 'Отзывы',
        footerContactTitle: 'Контакты',
        footerCity: 'Стамбул, Турция',
        footerPhone: '+90 (531) 728 56 23',
        footerEmail: 'info@elegancebeauty.com',
        footerBottom1: '© 2026 88 Studio Keratin Ankara. Все права защищены.',
        footerBottom2: 'Дизайн и разработка'
    }
};

function changeLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    
    // Navigation
    const navLinks = document.querySelectorAll('nav ul li a');
    if (navLinks[0]) navLinks[0].textContent = t.navServices;
    if (navLinks[1]) navLinks[1].textContent = t.navAbout;
    
    const contactBtn = document.querySelector('.nav-contact-btn');
    if (contactBtn) {
        const svg = contactBtn.querySelector('svg');
        contactBtn.textContent = t.navContact;
        if (svg) contactBtn.insertBefore(svg, contactBtn.firstChild);
    }
    
    // Hero
    const heroBadgeSpan = document.querySelector('.hero-badge-modern span');
    if (heroBadgeSpan) heroBadgeSpan.textContent = t.heroBadge;
    
    const heroHeading = document.querySelector('.hero-heading');
    if (heroHeading) {
        heroHeading.innerHTML = `${t.heroTitle} <br/><span class="text-highlight">${t.heroTitleHighlight}</span>`;
    }
    
    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) heroDesc.textContent = t.heroDesc;
    
    const btnPrimary = document.querySelector('.btn-primary-modern');
    if (btnPrimary) {
        const svg = btnPrimary.querySelector('svg');
        btnPrimary.textContent = t.heroBtn1;
        if (svg) btnPrimary.insertBefore(svg, btnPrimary.firstChild);
    }
    
    const btnSecondary = document.querySelector('.btn-secondary-modern');
    if (btnSecondary) {
        const svg = btnSecondary.querySelector('svg');
        btnSecondary.textContent = t.heroBtn2;
        if (svg) btnSecondary.appendChild(svg);
    }
    
    // Stats
    const stats = document.querySelectorAll('.stat-text-modern');
    if (stats[0]) stats[0].textContent = t.stat1;
    if (stats[1]) stats[1].textContent = t.stat2;
    if (stats[2]) stats[2].textContent = t.stat3;

    // Features strip
    const featureTitles = document.querySelectorAll('.features-strip .feature-item h3');
    const featureTexts = document.querySelectorAll('.features-strip .feature-item p');
    if (featureTitles[0]) featureTitles[0].textContent = t.features1Title;
    if (featureTexts[0]) featureTexts[0].textContent = t.features1Text;
    if (featureTitles[1]) featureTitles[1].textContent = t.features2Title;
    if (featureTexts[1]) featureTexts[1].textContent = t.features2Text;
    if (featureTitles[2]) featureTitles[2].textContent = t.features3Title;
    if (featureTexts[2]) featureTexts[2].textContent = t.features3Text;
    if (featureTitles[3]) featureTitles[3].textContent = t.features4Title;
    if (featureTexts[3]) featureTexts[3].textContent = t.features4Text;

    // Services section header
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
        const servicesLabel = servicesSection.querySelector('.section-label');
        const servicesTitle = servicesSection.querySelector('.section-title-new');
        const servicesDesc = servicesSection.querySelector('.section-desc');
        if (servicesLabel) servicesLabel.textContent = t.servicesSectionLabel;
        if (servicesTitle) servicesTitle.textContent = t.servicesSectionTitle;
        if (servicesDesc) servicesDesc.textContent = t.servicesSectionDesc;

        // Service cards
        const serviceCards = servicesSection.querySelectorAll('.service-card-new');
        const serviceTitles = [t.services1Title, t.services2Title, t.services3Title, t.services4Title];
        const serviceTexts = [t.services1Text, t.services2Text, t.services3Text, t.services4Text];
        serviceCards.forEach((card, index) => {
            const titleEl = card.querySelector('.service-title-new');
            const textEl = card.querySelector('.service-text');
            const linkEl = card.querySelector('.service-link-new');
            if (titleEl && serviceTitles[index]) titleEl.textContent = serviceTitles[index];
            if (textEl && serviceTexts[index]) textEl.textContent = serviceTexts[index];
            if (linkEl && t.servicesLink) {
                const svg = linkEl.querySelector('svg');
                linkEl.textContent = t.servicesLink;
                if (svg) linkEl.appendChild(svg);
            }
        });
    }

    // Why choose us
    const whySection = document.querySelector('.why-choose');
    if (whySection) {
        const whyLabel = whySection.querySelector('.section-label');
        const whyTitle = whySection.querySelector('.section-title-new');
        if (whyLabel) whyLabel.textContent = t.whySectionLabel;
        if (whyTitle) whyTitle.textContent = t.whySectionTitle;

        const whyCards = whySection.querySelectorAll('.why-card');
        const whyTitles = [t.why1Title, t.why2Title, t.why3Title, t.why4Title];
        const whyTexts = [t.why1Text, t.why2Text, t.why3Text, t.why4Text];
        whyCards.forEach((card, index) => {
            const titleEl = card.querySelector('h3');
            const textEl = card.querySelector('p');
            if (titleEl && whyTitles[index]) titleEl.textContent = whyTitles[index];
            if (textEl && whyTexts[index]) textEl.textContent = whyTexts[index];
        });
    }

    // About section
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const aboutLabel = aboutSection.querySelector('.section-label');
        const aboutTitle = aboutSection.querySelector('.about-title');
        const aboutDesc = aboutSection.querySelector('.about-description');
        if (aboutLabel && t.aboutSectionLabel) aboutLabel.textContent = t.aboutSectionLabel;
        if (aboutTitle && t.aboutTitleFirst && t.aboutTitleHighlight) {
            aboutTitle.innerHTML = `${t.aboutTitleFirst} <span class="highlight-text">${t.aboutTitleHighlight}</span>`;
        }
        if (aboutDesc && t.aboutDescription) aboutDesc.textContent = t.aboutDescription;

        const aboutFeatures = aboutSection.querySelectorAll('.about-feature-item');
        const aboutFeatureTitles = [t.aboutFeature1Title, t.aboutFeature2Title, t.aboutFeature3Title];
        const aboutFeatureTexts = [t.aboutFeature1Text, t.aboutFeature2Text, t.aboutFeature3Text];
        aboutFeatures.forEach((item, index) => {
            const titleEl = item.querySelector('.feature-content h4');
            const textEl = item.querySelector('.feature-content p');
            if (titleEl && aboutFeatureTitles[index]) titleEl.textContent = aboutFeatureTitles[index];
            if (textEl && aboutFeatureTexts[index]) textEl.textContent = aboutFeatureTexts[index];
        });

        const aboutStatsTexts = aboutSection.querySelectorAll('.about-stats .stat-text');
        if (aboutStatsTexts[0] && t.aboutStat1) aboutStatsTexts[0].textContent = t.aboutStat1;
        if (aboutStatsTexts[1] && t.aboutStat2) aboutStatsTexts[1].textContent = t.aboutStat2;
        if (aboutStatsTexts[2] && t.aboutStat3) aboutStatsTexts[2].textContent = t.aboutStat3;

        const aboutBtn = aboutSection.querySelector('.btn-about span');
        if (aboutBtn && t.aboutButton) aboutBtn.textContent = t.aboutButton;
    }

    // Testimonials
    const testimonialsSection = document.getElementById('testimonials');
    if (testimonialsSection) {
        const testLabel = testimonialsSection.querySelector('.section-label');
        const testTitle = testimonialsSection.querySelector('.section-title-new');
        if (testLabel && t.testimonialsSectionLabel) testLabel.textContent = t.testimonialsSectionLabel;
        if (testTitle && t.testimonialsSectionTitle) testTitle.textContent = t.testimonialsSectionTitle;

        const testimonialCards = testimonialsSection.querySelectorAll('.testimonial-card');
        const testimonialTexts = [t.testimonial1Text, t.testimonial2Text, t.testimonial3Text];
        const testimonialServices = [t.testimonial1Service, t.testimonial2Service, t.testimonial3Service];
        testimonialCards.forEach((card, index) => {
            const textEl = card.querySelector('.testimonial-text');
            const serviceEl = card.querySelector('.author-info span');
            if (textEl && testimonialTexts[index]) textEl.textContent = testimonialTexts[index];
            if (serviceEl && testimonialServices[index]) serviceEl.textContent = testimonialServices[index];
        });
    }

    // CTA section
    const ctaSection = document.querySelector('.cta-section');
    if (ctaSection) {
        const ctaTitle = ctaSection.querySelector('.cta-title');
        const ctaText = ctaSection.querySelector('.cta-text');
        const ctaBtn = ctaSection.querySelector('.btn-cta');
        if (ctaTitle && t.ctaTitle) ctaTitle.textContent = t.ctaTitle;
        if (ctaText && t.ctaText) ctaText.textContent = t.ctaText;
        if (ctaBtn && t.ctaButton) {
            const svg = ctaBtn.querySelector('svg');
            ctaBtn.textContent = t.ctaButton;
            if (svg) ctaBtn.insertBefore(svg, ctaBtn.firstChild);
        }
    }

    // Footer
    const footer = document.querySelector('footer');
    if (footer) {
        const desc = footer.querySelector('.f-desc');
        const quickTitle = footer.querySelectorAll('.fc h4')[0];
        const contactTitle = footer.querySelectorAll('.fc h4')[1];
        const quickLinks = footer.querySelectorAll('.fc:nth-child(2) ul li a');
        const contactItems = footer.querySelectorAll('.fc:nth-child(3) ul li');
        const bottomTexts = footer.querySelectorAll('.footer-bottom p');

        if (desc && t.footerDesc) desc.textContent = t.footerDesc;
        if (quickTitle && t.footerQuickLinksTitle) quickTitle.textContent = t.footerQuickLinksTitle;
        if (contactTitle && t.footerContactTitle) contactTitle.textContent = t.footerContactTitle;

        if (quickLinks[0] && t.footerQuick1) quickLinks[0].textContent = t.footerQuick1;
        if (quickLinks[1] && t.footerQuick2) quickLinks[1].textContent = t.footerQuick2;
        if (quickLinks[2] && t.footerQuick3) quickLinks[2].textContent = t.footerQuick3;

        if (contactItems[0] && t.footerCity) contactItems[0].textContent = t.footerCity;
        const phoneLink = contactItems[1] && contactItems[1].querySelector('a[href^="tel:"]');
        if (phoneLink && t.footerPhone) phoneLink.textContent = t.footerPhone;
        const emailLink = contactItems[2] && contactItems[2].querySelector('a[href^="mailto:"]');
        if (emailLink && t.footerEmail) emailLink.textContent = t.footerEmail;

        if (bottomTexts[0] && t.footerBottom1) bottomTexts[0].textContent = t.footerBottom1;
        if (bottomTexts[1] && t.footerBottom2) bottomTexts[1].textContent = t.footerBottom2;
    }
    
    // Active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Initialize
setTimeout(() => {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            changeLanguage(this.getAttribute('data-lang'));
        });
    });
    
    // Language Dropdown
    const langDropdown = document.querySelector('.lang-dropdown');
    const langTrigger = document.querySelector('.lang-trigger');
    const langOptions = document.querySelectorAll('.lang-option');
    const currentLangSpan = document.querySelector('.current-lang');
    
    if (langTrigger) {
        langTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            langDropdown.classList.toggle('active');
        });
    }
    
    langOptions.forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            const langText = this.textContent;
            
            // Update active state
            langOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // Update current language display
            if (currentLangSpan) {
                currentLangSpan.textContent = lang.toUpperCase();
            }
            
            // Change language
            changeLanguage(lang);
            
            // Close dropdown
            langDropdown.classList.remove('active');
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (langDropdown && !langDropdown.contains(e.target)) {
            langDropdown.classList.remove('active');
        }
    });
}, 100);

console.log('88 Studio Keratin Ankara - Website Loaded');
