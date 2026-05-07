const girlImage = document.getElementById('girl-image');
const girlContainer = document.getElementById('girl-container');

// Handle Mouse Movement for "3D" effect
girlContainer.addEventListener('mousemove', (e) => {
    const rect = girlContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (more subtle /15 instead of /10)
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    girlImage.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
});

// Reset on Mouse Leave
girlContainer.addEventListener('mouseleave', () => {
    girlImage.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    girlImage.style.transition = 'transform 0.5s ease-in-out';
    
    setTimeout(() => {
        girlImage.style.transition = 'transform 0.1s ease-out';
    }, 500);
});

// Intersection Observer for Section Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

const projectsSection = document.getElementById('projects');
if (projectsSection) {
    observer.observe(projectsSection);
}

const aboutSection = document.getElementById('about');
if (aboutSection) {
    observer.observe(aboutSection);
}

const adsSection = document.getElementById('ads');
if (adsSection) {
    observer.observe(adsSection);
}

const creativesSection = document.getElementById('creatives');
if (creativesSection) {
    observer.observe(creativesSection);
}

const staticAdsSection = document.getElementById('static-ads');
if (staticAdsSection) {
    observer.observe(staticAdsSection);
}

const contactSection = document.getElementById('contact');
if (contactSection) {
    observer.observe(contactSection);
}

// AI collections modal gallery
const projectAssetMap = import.meta.glob('./Projects/**/*.{png,jpg,jpeg,webp,avif}', {
    eager: true,
    query: '?url',
    import: 'default'
});

const projectAssetUrl = (path) => {
    const key = `.${path}`;
    return projectAssetMap[key] || path;
};

const collections = {
    chinese: {
        title: 'CHINESE',
        images: [
            projectAssetUrl('/Projects/chinese/girl flower.png'),
            projectAssetUrl('/Projects/chinese/girl horse.png'),
            projectAssetUrl('/Projects/chinese/girl sword.png'),
            projectAssetUrl('/Projects/chinese/old lady.png'),
            projectAssetUrl('/Projects/chinese/women fire.png'),
            projectAssetUrl('/Projects/chinese/tea women.png'),
            projectAssetUrl('/Projects/chinese/women.png')
        ]
    },
    egyptian: {
        title: 'EGYPTIAN GODS',
        images: [
            projectAssetUrl('/Projects/Egyptian gods/God1.png'),
            projectAssetUrl('/Projects/Egyptian gods/god2.png'),
            projectAssetUrl('/Projects/Egyptian gods/God 3.png'),
            projectAssetUrl('/Projects/Egyptian gods/space ship.png'),
            projectAssetUrl('/Projects/Egyptian gods/women god.png')
        ]
    },
    indian: {
        title: 'INDIAN GODS',
        images: [
            projectAssetUrl('/Projects/Indian Gods/krishna.png'),
            projectAssetUrl('/Projects/Indian Gods/shive.png'),
            projectAssetUrl('/Projects/Indian Gods/vishnu.png'),
            projectAssetUrl('/Projects/Indian Gods/krishna shiva brama.png'),
            projectAssetUrl('/Projects/Indian Gods/vishunu.png'),
            projectAssetUrl('/Projects/Indian Gods/shiva 2.png'),
            projectAssetUrl('/Projects/Indian Gods/vishnu 2.png')
        ]
    },
    gojo: {
        title: 'GOJO',
        images: [
            projectAssetUrl('/Projects/Gojo my interpertation/1.jpg'),
            projectAssetUrl('/Projects/Gojo my interpertation/2.jpg'),
            projectAssetUrl('/Projects/Gojo my interpertation/3.jpg'),
            projectAssetUrl('/Projects/Gojo my interpertation/4.jpg'),
            projectAssetUrl('/Projects/Gojo my interpertation/5.jpg')
        ]
    },
    superheros: {
        title: 'SUPER HEROS',
        images: [
            projectAssetUrl('/Projects/Super Heros/black panther.jpg'),
            projectAssetUrl('/Projects/Super Heros/captain america.jpg'),
            projectAssetUrl('/Projects/Super Heros/ironman.jpg'),
            projectAssetUrl('/Projects/Super Heros/spiderman.jpg'),
            projectAssetUrl('/Projects/Super Heros/tanos.jpg'),
            projectAssetUrl('/Projects/Super Heros/tree.jpg'),
            projectAssetUrl('/Projects/Super Heros/tree 2.jpg'),
            projectAssetUrl('/Projects/Super Heros/warrior.jpg')
        ]
    },
    anime: {
        title: 'ANIME',
        images: [
            projectAssetUrl('/Projects/Anime/add_the_colour_of_the_202605020603.jpeg'),
            projectAssetUrl('/Projects/Anime/Add_the_colours_in_the_202605020605.jpeg'),
            projectAssetUrl('/Projects/Anime/add_the_colours_of_the_202605020605.jpeg'),
            projectAssetUrl('/Projects/Anime/remove_the_pipe_2K_202605020604.jpeg')
        ]
    },
    oceandreams: {
        title: 'OCEAN DREAMS',
        images: [
            projectAssetUrl('/Projects/ocean dreams/1.jpeg'),
            projectAssetUrl('/Projects/ocean dreams/2.jpeg'),
            projectAssetUrl('/Projects/ocean dreams/3.jpeg'),
            projectAssetUrl('/Projects/ocean dreams/4.jpeg'),
            projectAssetUrl('/Projects/ocean dreams/5.jpeg')
        ]
    },
    painting: {
        title: 'PAINTING',
        images: [
            projectAssetUrl('/Projects/Painting/1.jpg'),
            projectAssetUrl('/Projects/Painting/2.jpg'),
            projectAssetUrl('/Projects/Painting/3.jpg'),
            projectAssetUrl('/Projects/Painting/4.jpg')
        ]
    }
};

const collectionButtons = document.querySelectorAll('.creative-collection');
const collectionModal = document.getElementById('collection-modal');
const collectionGallery = document.getElementById('collection-gallery');
const collectionTitle = document.getElementById('collection-title');
const collectionClose = document.getElementById('collection-close');
const collectionFeatured = document.getElementById('collection-featured');
const viewerPrev = document.getElementById('viewer-prev');
const viewerNext = document.getElementById('viewer-next');

let activeSet = null;
let activeIndex = 0;

const closeCollectionModal = () => {
    if (!collectionModal) return;
    collectionModal.classList.remove('open');
    collectionModal.setAttribute('aria-hidden', 'true');
};

const renderFeaturedImage = () => {
    if (!activeSet || !collectionFeatured) return;
    const src = activeSet.images[activeIndex];
    collectionFeatured.src = src;
    collectionFeatured.alt = `${activeSet.title} ${activeIndex + 1}`;

    const thumbs = collectionGallery.querySelectorAll('img');
    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle('active-thumb', index === activeIndex);
    });
};

const showPrevImage = () => {
    if (!activeSet) return;
    activeIndex = (activeIndex - 1 + activeSet.images.length) % activeSet.images.length;
    renderFeaturedImage();
};

const showNextImage = () => {
    if (!activeSet) return;
    activeIndex = (activeIndex + 1) % activeSet.images.length;
    renderFeaturedImage();
};

if (collectionButtons.length && collectionModal && collectionGallery && collectionTitle && collectionClose) {
    collectionButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.dataset.collection;
            const set = collections[key];
            if (!set) return;

            activeSet = set;
            activeIndex = 0;
            collectionTitle.textContent = set.title;
            collectionGallery.innerHTML = '';

            set.images.forEach((src, index) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `${set.title} ${index + 1}`;
                img.loading = 'lazy';
                img.addEventListener('click', () => {
                    activeIndex = index;
                    renderFeaturedImage();
                });
                collectionGallery.appendChild(img);
            });

            renderFeaturedImage();
            collectionModal.classList.add('open');
            collectionModal.setAttribute('aria-hidden', 'false');
        });
    });

    collectionClose.addEventListener('click', closeCollectionModal);
    if (viewerPrev) viewerPrev.addEventListener('click', showPrevImage);
    if (viewerNext) viewerNext.addEventListener('click', showNextImage);

    collectionModal.addEventListener('click', (event) => {
        if (event.target === collectionModal) {
            closeCollectionModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeCollectionModal();
        }
        if (collectionModal.classList.contains('open') && event.key === 'ArrowLeft') {
            showPrevImage();
        }
        if (collectionModal.classList.contains('open') && event.key === 'ArrowRight') {
            showNextImage();
        }
    });
}

// Video Playback Management
const adItems = document.querySelectorAll('.ad-item');
adItems.forEach(item => {
    const video = item.querySelector('video');
    const overlay = item.querySelector('.ad-overlay');
    
    item.addEventListener('click', (e) => {
        // If they click on the video itself (not the overlay), let the native controls handle it
        if (e.target === video) return;
        
        if (video.paused) {
            video.play().catch(err => console.error("Error playing video:", err));
        } else {
            video.pause();
        }
    });

    video.addEventListener('play', () => {
        item.classList.add('is-playing');
    });

    video.addEventListener('pause', () => {
        item.classList.remove('is-playing');
    });
    
    // Keep videos lightweight until user interaction
    video.preload = 'metadata';
});

// Word reveal for About section paragraphs
const revealParagraphs = document.querySelectorAll('#about .reveal-text');

const wrapTextNodeWords = (textNode, parent) => {
    const normalized = textNode.textContent.replace(/\s+/g, ' ').trim();
    if (!normalized) return;

    normalized.split(' ').forEach((word) => {
        const span = document.createElement('span');
        span.textContent = word;
        parent.appendChild(span);
        parent.appendChild(document.createTextNode(' '));
    });
};

const wrapWordsPreserveMarkup = (sourceNode, targetNode) => {
    sourceNode.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
            wrapTextNodeWords(child, targetNode);
            return;
        }

        if (child.nodeType === Node.ELEMENT_NODE) {
            const cloned = document.createElement(child.tagName.toLowerCase());
            for (const attr of child.attributes) {
                cloned.setAttribute(attr.name, attr.value);
            }
            wrapWordsPreserveMarkup(child, cloned);
            targetNode.appendChild(cloned);
            targetNode.appendChild(document.createTextNode(' '));
        }
    });
};

revealParagraphs.forEach((paragraph) => {
    const template = paragraph.cloneNode(true);
    paragraph.innerHTML = '';
    wrapWordsPreserveMarkup(template, paragraph);
});

const wrapReveal = () => {
    if (!aboutSection || !aboutSection.classList.contains('visible')) return;

    revealParagraphs.forEach((paragraph, index) => {
        setTimeout(() => {
            paragraph.classList.add('para-revealed');
        }, index * 140);
    });

    const allWords = document.querySelectorAll('#about .reveal-text span');
    allWords.forEach((span, index) => {
        setTimeout(() => {
            span.classList.add('revealed');
        }, 220 + (index * 45));
    });
};

// Check for reveal on scroll (or within observer)
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            wrapReveal();
        }
    });
}, { threshold: 0.35 });

if (aboutSection) {
    aboutObserver.observe(aboutSection);
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
const navItems = document.querySelectorAll('.nav-item');
const sectionToNav = {
    home: 'home',
    about: 'about',
    projects: 'projects',
    ads: 'projects',
    creatives: 'projects',
    'static-ads': 'projects',
    contact: 'contact'
};
const trackedSectionIds = Object.keys(sectionToNav);

const setActiveNav = () => {
    let currentNav = 'home';
    trackedSectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
            currentNav = sectionToNav[id];
        }
    });

    navItems.forEach((item) => {
        const target = item.getAttribute('href')?.replace('#', '');
        item.classList.toggle('active', target === currentNav);
    });
};

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    setActiveNav();
});
setActiveNav();

// Log for confirmation
console.log('Portfolio initialized with 3D interactions and polished UI');
