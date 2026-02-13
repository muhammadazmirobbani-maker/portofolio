// ===========================
// MOBILE NAVIGATION TOGGLE
// ===========================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===========================
// SMOOTH SCROLLING
// ===========================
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

// ===========================
// NAVBAR BACKGROUND ON SCROLL
// ===========================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(0, 212, 255, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 212, 255, 0.1)';
    }
});

// ===========================
// SKILL CARD TOGGLE
// ===========================
function toggleSkill(skillId) {
    const content = document.getElementById(`${skillId}-content`);
    const toggle = document.getElementById(`${skillId}-toggle`);
    const card = content.closest('.skill-card');
    
    // Check if already active
    const isActive = content.classList.contains('active');
    
    // Close all other skill cards first
    document.querySelectorAll('.skill-card__content').forEach(otherContent => {
        if (otherContent !== content) {
            otherContent.classList.remove('active');
            const otherToggle = otherContent.closest('.skill-card').querySelector('.skill-card__toggle');
            otherToggle.classList.remove('active');
            const otherProgressBar = otherContent.querySelector('.skill-bar__progress');
            otherProgressBar.style.width = '0';
        }
    });
    
    // Toggle current card
    if (isActive) {
        // Close if already open
        content.classList.remove('active');
        toggle.classList.remove('active');
        const progressBar = content.querySelector('.skill-bar__progress');
        progressBar.style.width = '0';
    } else {
        // Open this card
        content.classList.add('active');
        toggle.classList.add('active');
        
        // Animate progress bar when opening
        setTimeout(() => {
            const progressBar = content.querySelector('.skill-bar__progress');
            const targetWidth = progressBar.getAttribute('data-width');
            progressBar.style.width = targetWidth;
        }, 100);
        
        // Scroll the card into view smoothly
        setTimeout(() => {
            card.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'nearest',
                inline: 'nearest'
            });
        }, 300);
        
        // Add a subtle pulse animation to the card
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = 'pulseCard 0.5s ease';
        }, 10);
    }
}

// Initialize all skill cards as closed
document.addEventListener('DOMContentLoaded', () => {
    const skillContents = document.querySelectorAll('.skill-card__content');
    skillContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Add pulse animation to stylesheet
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulseCard {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.02);
            }
        }
        
        .skill-card {
            transition: all 0.3s ease;
        }
        
        .skill-card:hover {
            cursor: pointer;
        }
        
        .skill-card__header:hover {
            background: linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(131, 56, 236, 0.15) 100%);
        }
    `;
    document.head.appendChild(pulseStyle);
});

// ===========================
// INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all skill cards and experience cards
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.skill-card, .experience-card, .certificate-item');
    elements.forEach(el => observer.observe(el));
});

// ===========================
// CERTIFICATE UPLOAD FOR EXPERIENCE
// ===========================
function uploadCertificate(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const file = input.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const fileType = file.type;
            
            if (fileType.startsWith('image/')) {
                preview.innerHTML = `
                    <div style="position: relative;">
                        <img src="${e.target.result}" alt="Certificate Preview" 
                             style="max-width: 100%; border-radius: 10px; box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);">
                        <button onclick="removeCertificate('${previewId}')" 
                                style="position: absolute; top: 10px; right: 10px; 
                                       background: #ff006e; color: white; border: none; 
                                       padding: 0.5rem 1rem; border-radius: 5px; 
                                       cursor: pointer; font-weight: bold;">
                            ✕ Hapus
                        </button>
                    </div>
                    <p style="color: #00d4ff; margin-top: 1rem; text-align: center;">
                        ✓ Sertifikat berhasil diunggah: ${file.name}
                    </p>
                `;
            } else if (fileType === 'application/pdf') {
                preview.innerHTML = `
                    <div style="text-align: center; padding: 2rem; 
                                background: rgba(0, 212, 255, 0.1); 
                                border-radius: 10px;">
                        <i class="fas fa-file-pdf" style="font-size: 4rem; color: #ff006e;"></i>
                        <p style="color: #00d4ff; margin-top: 1rem;">
                            ✓ PDF berhasil diunggah: ${file.name}
                        </p>
                        <button onclick="removeCertificate('${previewId}')" 
                                style="margin-top: 1rem; background: #ff006e; 
                                       color: white; border: none; 
                                       padding: 0.5rem 1rem; border-radius: 5px; 
                                       cursor: pointer; font-weight: bold;">
                            ✕ Hapus
                        </button>
                    </div>
                `;
            }
        };
        
        reader.readAsDataURL(file);
    }
}

function removeCertificate(previewId) {
    const preview = document.getElementById(previewId);
    preview.innerHTML = '';
}

// ===========================
// ADD NEW EXPERIENCE
// ===========================
let experienceCount = 1;

function addNewExperience() {
    experienceCount++;
    const container = document.getElementById('dynamic-experiences');
    
    const newExperience = document.createElement('div');
    newExperience.className = 'experience-card fade-in-up';
    newExperience.innerHTML = `
        <div class="experience-header">
            <div class="experience-icon">
                <i class="fas fa-briefcase"></i>
            </div>
            <div class="experience-info">
                <input type="text" placeholder="Nama Perusahaan/Organisasi" 
                       class="experience-input" style="width: 100%; padding: 0.5rem; 
                       background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); 
                       border-radius: 8px; color: white; font-size: 1.2rem; margin-bottom: 0.5rem;">
                <input type="text" placeholder="Periode (contoh: Jan 2024 - Mar 2024)" 
                       class="experience-input" style="width: 100%; padding: 0.5rem; 
                       background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); 
                       border-radius: 8px; color: #a0aec0; font-size: 0.9rem; margin-bottom: 0.5rem;">
                <input type="text" placeholder="Posisi/Jabatan" 
                       class="experience-input" style="width: 100%; padding: 0.5rem; 
                       background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); 
                       border-radius: 8px; color: white; font-size: 1rem;">
            </div>
        </div>
        <div class="experience-description">
            <textarea placeholder="Deskripsi pekerjaan dan tanggung jawab..." 
                      style="width: 100%; min-height: 100px; padding: 1rem; 
                      background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); 
                      border-radius: 8px; color: #a0aec0; font-size: 1rem; 
                      font-family: 'Segoe UI', sans-serif; resize: vertical;"></textarea>
            
            <h4 style="color: #00d4ff; margin-top: 1.5rem;">🚀 Teknologi yang digunakan:</h4>
            <input type="text" placeholder="Contoh: Python, JavaScript, React (pisahkan dengan koma)" 
                   class="tech-input-${experienceCount}" style="width: 100%; padding: 0.8rem; 
                   background: rgba(0, 212, 255, 0.05); border: 1px solid rgba(0, 212, 255, 0.2); 
                   border-radius: 8px; color: white; margin-top: 0.5rem;">
            <div class="tech-stack tech-display-${experienceCount}" style="margin-top: 1rem;"></div>
        </div>
        
        <div class="certificate-upload-section">
            <h4>📜 Upload Sertifikat:</h4>
            <div class="upload-container">
                <input type="file" id="cert-${experienceCount}" accept="image/*,.pdf" 
                       onchange="uploadCertificate('cert-${experienceCount}', 'preview-${experienceCount}')">
                <label for="cert-${experienceCount}" class="upload-btn">
                    <i class="fas fa-upload"></i> Pilih File Sertifikat
                </label>
                <div id="preview-${experienceCount}" class="certificate-preview"></div>
            </div>
        </div>
        
        <button onclick="removeExperience(this)" 
                style="margin-top: 1rem; background: #ff006e; color: white; 
                       border: none; padding: 0.8rem 1.5rem; border-radius: 10px; 
                       cursor: pointer; font-weight: bold; transition: 0.3s;">
            <i class="fas fa-trash"></i> Hapus Pengalaman
        </button>
    `;
    
    container.appendChild(newExperience);
    
    // Add event listener for tech input
    const techInput = newExperience.querySelector(`.tech-input-${experienceCount}`);
    const techDisplay = newExperience.querySelector(`.tech-display-${experienceCount}`);
    
    techInput.addEventListener('input', (e) => {
        const techs = e.target.value.split(',').map(tech => tech.trim()).filter(tech => tech);
        techDisplay.innerHTML = techs.map(tech => 
            `<span class="tech-badge">${tech}</span>`
        ).join('');
    });
    
    // Scroll to new experience
    newExperience.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function removeExperience(button) {
    const card = button.closest('.experience-card');
    card.style.opacity = '0';
    card.style.transform = 'translateX(-50px)';
    setTimeout(() => card.remove(), 300);
}

// ===========================
// CERTIFICATE GALLERY MANAGEMENT
// ===========================
function previewNewCert() {
    const input = document.getElementById('cert-file');
    const preview = document.getElementById('new-cert-preview');
    const file = input.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const fileType = file.type;
            
            if (fileType.startsWith('image/')) {
                preview.innerHTML = `
                    <img src="${e.target.result}" alt="Certificate Preview" 
                         style="max-width: 100%; max-height: 300px; border-radius: 10px; 
                                box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);">
                    <p style="color: #00d4ff; margin-top: 1rem; text-align: center;">
                        Preview: ${file.name}
                    </p>
                `;
            } else if (fileType === 'application/pdf') {
                preview.innerHTML = `
                    <div style="text-align: center; padding: 2rem;">
                        <i class="fas fa-file-pdf" style="font-size: 4rem; color: #ff006e;"></i>
                        <p style="color: #00d4ff; margin-top: 1rem;">
                            PDF dipilih: ${file.name}
                        </p>
                    </div>
                `;
            }
        };
        
        reader.readAsDataURL(file);
    }
}

function addCertificate() {
    const name = document.getElementById('cert-name').value;
    const issuer = document.getElementById('cert-issuer').value;
    const date = document.getElementById('cert-date').value;
    const fileInput = document.getElementById('cert-file');
    
    if (!name || !issuer || !date || !fileInput.files[0]) {
        alert('⚠️ Harap isi semua field dan pilih file sertifikat!');
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const gallery = document.getElementById('certificates-gallery');
        
        // Remove placeholder if exists
        const placeholder = gallery.querySelector('.certificate-item');
        if (placeholder && placeholder.querySelector('i.fa-certificate')) {
            placeholder.remove();
        }
        
        const certItem = document.createElement('div');
        certItem.className = 'certificate-item fade-in-up';
        
        const fileType = file.type;
        let imageContent;
        
        if (fileType.startsWith('image/')) {
            imageContent = `<img src="${e.target.result}" alt="${name}">`;
        } else {
            imageContent = `
                <i class="fas fa-file-pdf"></i>
                <p style="color: #a0aec0; margin-top: 1rem;">PDF Certificate</p>
            `;
        }
        
        certItem.innerHTML = `
            <div class="certificate-image">
                ${imageContent}
            </div>
            <div class="certificate-info">
                <h4>${name}</h4>
                <p><strong>Penerbit:</strong> ${issuer}</p>
                <p><strong>Tanggal:</strong> ${new Date(date).toLocaleDateString('id-ID', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}</p>
                <button onclick="removeCertificateItem(this)" 
                        style="margin-top: 1rem; background: #ff006e; color: white; 
                               border: none; padding: 0.5rem 1rem; border-radius: 8px; 
                               cursor: pointer; width: 100%; font-weight: bold;">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </div>
        `;
        
        gallery.appendChild(certItem);
        
        // Clear form
        document.getElementById('cert-name').value = '';
        document.getElementById('cert-issuer').value = '';
        document.getElementById('cert-date').value = '';
        document.getElementById('cert-file').value = '';
        document.getElementById('new-cert-preview').innerHTML = '';
        
        // Show success message
        showNotification('✓ Sertifikat berhasil ditambahkan!');
        
        // Scroll to new certificate
        certItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    
    reader.readAsDataURL(file);
}

function removeCertificateItem(button) {
    const item = button.closest('.certificate-item');
    item.style.opacity = '0';
    item.style.transform = 'scale(0.8)';
    setTimeout(() => {
        item.remove();
        
        // Add placeholder back if gallery is empty
        const gallery = document.getElementById('certificates-gallery');
        if (gallery.children.length === 0) {
            gallery.innerHTML = `
                <div class="certificate-item">
                    <div class="certificate-image">
                        <i class="fas fa-certificate"></i>
                        <p>Upload sertifikat pertama Anda</p>
                    </div>
                    <div class="certificate-info">
                        <h4>Sertifikat akan muncul di sini</h4>
                        <p>Gunakan form di atas untuk menambah sertifikat</p>
                    </div>
                </div>
            `;
        }
    }, 300);
}

// ===========================
// NOTIFICATION SYSTEM
// ===========================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 212, 255, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: bold;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// TYPING EFFECT FOR HERO
// ===========================
window.addEventListener('load', () => {
    const subtitle = document.querySelector('.hero__subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 500);
    }
});

// ===========================
// PARALLAX EFFECT ON SCROLL
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero__photo');
    
    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===========================
// ACTIVE NAVIGATION HIGHLIGHT
// ===========================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active state styling
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
    }
    
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(navStyle);

console.log('🚀 Portfolio Interactive System Loaded!');
console.log('💻 Developed with ❤️');
