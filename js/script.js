// ==============================================
// 1. Smooth anchor scroll
// ==============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ==============================================
// 2. Navbar style & active section highlight
// ==============================================
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section, #imageprincipale');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    let currentSection = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 120) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
});

// ==============================================
// 3. Image Carousel (auto play + manual controls + fade)
// ==============================================
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let slideIndex = 0;
let carouselInterval;

function showSlide(n) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slideIndex = (n + slides.length) % slides.length;
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function startCarousel() {
    carouselInterval = setInterval(() => {
        showSlide(slideIndex + 1);
    }, 4000);
}
startCarousel();

prevBtn.addEventListener('click', () => {
    clearInterval(carouselInterval);
    showSlide(slideIndex - 1);
    startCarousel();
});

nextBtn.addEventListener('click', () => {
    clearInterval(carouselInterval);
    showSlide(slideIndex + 1);
    startCarousel();
});

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        clearInterval(carouselInterval);
        showSlide(idx);
        startCarousel();
    });
});

// ==============================================
// 4. Itinerary table: expand details on click
// ==============================================
const rows = document.querySelectorAll('.itinerary-row');
rows.forEach(row => {
    row.addEventListener('click', () => {
        const detail = row.querySelector('.details-content');
        detail.classList.toggle('show');
    });
});

// ==============================================
//object array + dynamic render + read more/less + like counter
// ==============================================
const travelNotes = [
    {
        img: "./media/chateau-d-eau.jpg",
        title: "First Day in Oostende",
        date: "May 20, 2026",
        fullText: "Our arrival went very smoothly. The staff is friendly and the rooms are comfortable. We ended the day with a walk along the coast to watch the sunset over the Atlantic Ocean. A wonderful start to our holiday!"
    },
    {
        img: "./media/play-space.png",
        title: "Fun Time at the Playground",
        date: "May 21, 2026",
        fullText: "The nearby recreation area was a big hit with the kids. It is a safe and well-maintained space where they can play freely. We enjoyed a lovely family afternoon before heading back to our accommodation."
    },
    {
        img: "./media/parkanimalier.webp",
        title: "Great Day at the Zoo",
        date: "May 22, 2026",
        fullText: "The local zoo is a must-visit attraction. You can discover many animal species in a green and pleasant environment. Daily activities are available for visitors of all ages."
    }
];

const notesContainer = document.getElementById('notesContainer');

function renderNotes() {
    notesContainer.innerHTML = "";
    travelNotes.forEach((note, idx) => {
        const noteCard = document.createElement('div');
        noteCard.className = "note-card";
        noteCard.innerHTML = `
            <img src="${note.img}" alt="${note.title}" class="note-img">
            <div class="note-content">
                <p class="note-date">${note.date}</p>
                <h3 class="note-title">${note.title}</h3>
                <p class="note-text short-text">${note.fullText.substring(0, 100)}...</p>
                <p class="note-text full-text" style="display:none;">${note.fullText}</p>
                <span class="read-more" data-id="${idx}">Read More</span>
                <div class="like-btn" data-like="${idx}">
                    <i class="fa fa-heart"></i>
                    <span class="like-count">0</span>
                </div>
            </div>
        `;
        notesContainer.appendChild(noteCard);
    });

    // Read More / Read Less toggle
    document.querySelectorAll('.read-more').forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.parentElement;
            const shortText = parent.querySelector('.short-text');
            const fullText = parent.querySelector('.full-text');
            if(fullText.style.display === "none"){
                shortText.style.display = "none";
                fullText.style.display = "block";
                this.textContent = "Read Less";
            } else {
                fullText.style.display = "none";
                shortText.style.display = "block";
                this.textContent = "Read More";
            }
        });
    });

    // Like button interaction
    document.querySelectorAll('.like-btn').forEach(likeBtn => {
        likeBtn.addEventListener('click', function() {
            if(!this.classList.contains('liked')){
                this.classList.add('liked');
                const count = this.querySelector('.like-count');
                count.textContent = parseInt(count.textContent) + 1;
            }
        });
    });
}
renderNotes();

// ==============================================
// 6. Guestbook: form validation + new messages on top
// ==============================================
const guestForm = document.getElementById('guestbookForm');
const nickInput = document.getElementById('nickname');
const msgInput = document.getElementById('message');
const warnMsg = document.getElementById('warnMsg');
const msgList = document.getElementById('messagesList');

guestForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = nickInput.value.trim();
    const message = msgInput.value.trim();

    if(!name || !message){
        warnMsg.style.display = "block";
        return;
    }
    warnMsg.style.display = "none";

    const newMessage = document.createElement('div');
    newMessage.className = "message-item";
    newMessage.innerHTML = `
        <p class="msg-nick">${name}</p>
        <p>${message}</p>
    `;
    msgList.insertBefore(newMessage, msgList.firstChild);

    nickInput.value = "";
    msgInput.value = "";
});

// ==============================================
// 7. Back to top button
// ==============================================
const btnBack = document.getElementById('backTop');
window.addEventListener('scroll', () => {
    btnBack.style.display = window.scrollY > 300 ? "block" : "none";
});
btnBack.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==============================================
// 8. Contact form validation
// ==============================================
const formContact = document.querySelector('footer form');
formContact.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = formContact[0].value.trim();
    const email = formContact[1].value.trim();
    const msg = formContact[2].value.trim();

    if (!name || !email || !msg) {
        alert("Please fill in all fields!");
        return;
    }
    alert("Your message has been sent successfully!");
    formContact.reset();
});

// ==============================================
// 9. Login dropdown menu
// ==============================================
const menuLogin = document.querySelector('.menu-login');
const sousMenu = document.querySelector('.sous-menu');
menuLogin.addEventListener('mouseenter', () => {
    sousMenu.style.opacity = "1";
    sousMenu.style.visibility = "visible";
});
menuLogin.addEventListener('mouseleave', () => {
    sousMenu.style.opacity = "0";
    sousMenu.style.visibility = "hidden";
});

// ==============================================
// 10. Image scroll animation
// ==============================================
const images = document.querySelectorAll('.imagepresentation img');
function checkImages() {
    images.forEach(img => {
        const position = img.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            img.style.opacity = "1";
            img.style.transform = "translateY(0)";
        }
    });
}
window.addEventListener('scroll', checkImages);
window.addEventListener('load', checkImages);


// ==============================================
// LOGIN / PROFIL UTILISATEUR + MODALE POPUP + ANNULATION CORRIGÉ
// ==============================================
document.addEventListener('DOMContentLoaded', function() {
    const userMenu = document.getElementById('userMenu');
    const authText = document.getElementById('authText');
    const sousMenu = document.querySelector('.sous-menu');

    // Éléments de la modale
    const profileModal = document.getElementById('profileModal');
    const closeModal = document.querySelector('.close-modal');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const bookingHistoryContent = document.getElementById('bookingHistoryContent');
    const cancelBookingBtn = document.getElementById("cancelBookingBtn");

    // Vérifier utilisateur connecté (une seule fois au chargement)
    const userEmail = localStorage.getItem('userLoggedIn');
    const userName = localStorage.getItem('userFullName');

    if (userEmail) {
        // Afficher nom dans navbar
        if (userName) {
            authText.innerHTML = `<i class="fa fa-user-circle"></i> ${userName}`;
        } else {
            authText.innerHTML = `<i class="fa fa-user-circle"></i> ${userEmail.split('@')[0]}`;
        }
        authText.classList.add('user-profile');

        // Menu utilisateur
        sousMenu.innerHTML = `
            <div class="static-profile">My Profile</div>
            <a href="#" id="openProfileModal">My Bookings</a>
            <a href="#" id="logoutBtn">Log Out</a>
            <a href="#contact" class="contact">CONTACT</a>
        `;

        // Fonction pour mettre à jour l'affichage des réservations
        function updateBookingDisplay() {
            const lastBooking = localStorage.getItem('lastBooking');
            if (lastBooking) {
                bookingHistoryContent.innerHTML = `<div class="booking-item">${lastBooking}</div>`;
                cancelBookingBtn.style.display = "block";
            } else {
                bookingHistoryContent.innerHTML = `<p>No booking yet. Go to <a href="#book">Book</a> to make a reservation.</p>`;
                cancelBookingBtn.style.display = "none";
            }
        }

        // Ouvrir modale + actualiser contenu à chaque clic
        document.getElementById('openProfileModal').addEventListener('click', function(e) {
            e.preventDefault();

            // Infos profil (toujours les mêmes)
            profileName.textContent = userName || "Guest";
            profileEmail.textContent = userEmail;

            // Actualiser réservation À CHAQUE OUVERTURE
            updateBookingDisplay();

            // Afficher popup
            profileModal.style.display = "block";
        });

        // Annulation réservation (écouteur déclaré UNE SEULE FOIS)
        cancelBookingBtn.addEventListener("click", function() {
            if (confirm("Are you sure you want to cancel your booking?")) {
                localStorage.removeItem("lastBooking");
                // Mettre à jour l'affichage immédiatement après suppression
                updateBookingDisplay();
            }
        });

        // Fermer modale croix
        closeModal.addEventListener('click', function() {
            profileModal.style.display = "none";
        });

        // Fermer modale clic extérieur
        window.addEventListener('click', function(e) {
            if (e.target === profileModal) {
                profileModal.style.display = "none";
            }
        });

        // Déconnexion
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userFullName');
            alert('Logged out successfully');
            window.location.reload();
        });
    }
});

// ==============================================
// BOOKING FORM
// ==============================================
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const room = document.getElementById('room').value;
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const guests = document.getElementById('guests').value;
  const message = document.getElementById('message').value;

  // Vérification simple
  if (!name || !email || !room || !checkin || !checkout || !guests) {
    alert("Please fill all required fields!");
    return;
  }

  // Résumé de la réservation
  const bookingDetails = `
  Booking Confirmed!
  Name: ${name}
  Email: ${email}
  Room: ${room}
  Check-in: ${checkin}
  Check-out: ${checkout}
  Guests: ${guests}
  `;

  alert(bookingDetails);

  // Sauvegarder dans le navigateur
  localStorage.setItem('lastBooking', bookingDetails);

  // Réinitialiser le formulaire
  bookingForm.reset();
});