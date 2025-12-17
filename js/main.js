/**
 * AMARIA CAFÉ - MAIN JAVASCRIPT
 * Handles all interactive features of the website
 */

// ============================================
// SET MINIMUM DATE FOR RESERVATIONS (PREVENT PAST DATES)
// ============================================
function setMinimumDate() {
  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const minDate = `${year}-${month}-${day}`;
  
  // Set minimum date for all date inputs
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    input.setAttribute('min', minDate);
  });
}

// Set minimum date when page loads
document.addEventListener('DOMContentLoaded', setMinimumDate);

// ============================================
// EMAIL VALIDATION
// ============================================
// List of valid email providers
const validEmailProviders = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'protonmail.com',
  'aol.com',
  'mail.com',
  'yandex.com',
  'zoho.com',
  'gmx.com',
  'live.com',
  'msn.com',
  'rediffmail.com',
  'inbox.com'
];

// Validate email format and domain
function validateEmail(email) {
  if (!email || email.trim() === '') {
    return { valid: false, message: '' };
  }
  
  // Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, message: 'Invalid email format' };
  }
  
  // Extract domain
  const domain = email.split('@')[1]?.toLowerCase();
  if (!domain) {
    return { valid: false, message: 'Invalid email format' };
  }
  
  // Check if domain is in valid providers list
  const isValidProvider = validEmailProviders.some(provider => 
    domain === provider || domain.endsWith('.' + provider)
  );
  
  if (!isValidProvider) {
    return { valid: false, message: 'Please use a valid email provider (Gmail, Yahoo, Outlook, etc.)' };
  }
  
  return { valid: true, message: '' };
}

// Setup email validation for an input
function setupEmailValidation(emailInputId) {
  const emailInput = document.getElementById(emailInputId);
  if (!emailInput) return;
  
  // Remove existing validation classes on input
  emailInput.addEventListener('input', function() {
    const email = this.value.trim();
    
    // Remove previous validation classes
    this.classList.remove('email-valid', 'email-invalid');
    
    // Only validate if user has typed something
    if (email.length > 0) {
      const validation = validateEmail(email);
      
      if (validation.valid) {
        this.classList.add('email-valid');
        this.classList.remove('email-invalid');
      } else {
        this.classList.add('email-invalid');
        this.classList.remove('email-valid');
      }
    }
  });
  
  // Validate on blur (when user leaves the field)
  emailInput.addEventListener('blur', function() {
    const email = this.value.trim();
    this.classList.remove('email-valid', 'email-invalid');
    
    if (email.length > 0) {
      const validation = validateEmail(email);
      if (validation.valid) {
        this.classList.add('email-valid');
      } else {
        this.classList.add('email-invalid');
      }
    }
  });
}

// Setup email validation for all email inputs when page loads
document.addEventListener('DOMContentLoaded', () => {
  setupEmailValidation('email-modal');
  setupEmailValidation('contact-email');
  setupEmailValidation('email');
});

// ============================================
// PHONE NUMBER VALIDATION
// ============================================
// Validate phone number (only digits, allow +, -, spaces, parentheses)
function validatePhone(phone) {
  if (!phone || phone.trim() === '') {
    return { valid: false, message: '' };
  }
  
  // Remove common formatting characters for validation
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  
  // Check if only digits remain
  const onlyDigits = /^\d+$/.test(cleaned);
  
  if (!onlyDigits) {
    return { valid: false, message: 'Phone number should only contain numbers' };
  }
  
  // Check minimum length (at least 7 digits, allow up to 15)
  if (cleaned.length < 7) {
    return { valid: false, message: 'Phone number is too short' };
  }
  
  if (cleaned.length > 15) {
    return { valid: false, message: 'Phone number is too long' };
  }
  
  return { valid: true, message: '' };
}

// Setup phone validation for an input
function setupPhoneValidation(phoneInputId) {
  const phoneInput = document.getElementById(phoneInputId);
  if (!phoneInput) return;
  
  // Prevent non-numeric characters (allow digits, +, -, spaces, parentheses)
  phoneInput.addEventListener('input', function(e) {
    let value = this.value;
    
    // Remove any characters that are not digits, +, -, spaces, or parentheses
    value = value.replace(/[^\d\+\-\(\)\s]/g, '');
    
    // Update the value
    if (value !== this.value) {
      this.value = value;
    }
    
    // Validate
    this.classList.remove('phone-valid', 'phone-invalid');
    
    if (value.length > 0) {
      const validation = validatePhone(value);
      
      if (validation.valid) {
        this.classList.add('phone-valid');
        this.classList.remove('phone-invalid');
      } else {
        this.classList.add('phone-invalid');
        this.classList.remove('phone-valid');
      }
    }
  });
  
  // Validate on blur (when user leaves the field)
  phoneInput.addEventListener('blur', function() {
    const phone = this.value.trim();
    this.classList.remove('phone-valid', 'phone-invalid');
    
    if (phone.length > 0) {
      const validation = validatePhone(phone);
      if (validation.valid) {
        this.classList.add('phone-valid');
      } else {
        this.classList.add('phone-invalid');
      }
    }
  });
  
  // Prevent paste of invalid characters
  phoneInput.addEventListener('paste', function(e) {
    e.preventDefault();
    const pastedText = (e.clipboardData || window.clipboardData).getData('text');
    const cleaned = pastedText.replace(/[^\d\+\-\(\)\s]/g, '');
    this.value = cleaned;
    
    // Trigger validation
    this.dispatchEvent(new Event('input'));
  });
}

// Setup phone validation for all phone inputs when page loads
document.addEventListener('DOMContentLoaded', () => {
  setupPhoneValidation('phone-modal');
  setupPhoneValidation('phone');
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn && navMenu) {
  // Toggle mobile menu on button click
  mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-menu');
    mobileMenuBtn.classList.toggle('active');
  });

  // Close menu when clicking a navigation link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-menu');
      mobileMenuBtn.classList.remove('active');
    });
  });
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

if (testimonialCards.length > 0) {
  // Auto-rotate testimonials every 5 seconds
  setInterval(() => {
    testimonialCards[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    
    testimonialCards[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }, 5000);

  // Manual navigation via dots
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      testimonialCards[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      
      currentSlide = index;
      
      testimonialCards[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    });
  });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// FADE IN ON SCROLL ANIMATION
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply fade-in animation to cards and gallery items
document.querySelectorAll('.menu-card, .gallery-item, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(el);
});

// ============================================
// FORM HANDLING
// ============================================

// Convert 12-hour time to 24-hour format for storage
function convertTo24Hour(hour, minute, ampm) {
  let hour24 = parseInt(hour);
  if (ampm === 'PM' && hour24 !== 12) {
    hour24 += 12;
  } else if (ampm === 'AM' && hour24 === 12) {
    hour24 = 0;
  }
  return `${hour24.toString().padStart(2, '0')}:${minute}`;
}

// Convert 24-hour time to 12-hour format for display
function convertTo12Hour(time24) {
  if (!time24) return '';
  const [hour, minute] = time24.split(':');
  const hourNum = parseInt(hour);
  const ampm = hourNum >= 12 ? 'PM' : 'AM';
  let hour12 = hourNum % 12;
  if (hour12 === 0) hour12 = 12;
  return `${hour12.toString().padStart(2, '0')}:${minute} ${ampm}`;
}

// Update hidden time input when time selects change
function setupTimeInputs(hourId, minuteId, ampmId, hiddenTimeId) {
  const hourSelect = document.getElementById(hourId);
  const minuteSelect = document.getElementById(minuteId);
  const ampmSelect = document.getElementById(ampmId);
  const hiddenInput = document.getElementById(hiddenTimeId);
  
  if (hourSelect && minuteSelect && ampmSelect && hiddenInput) {
    function updateTime() {
      const hour = hourSelect.value;
      const minute = minuteSelect.value;
      const ampm = ampmSelect.value;
      
      if (hour && minute && ampm) {
        hiddenInput.value = convertTo24Hour(hour, minute, ampm);
      } else {
        hiddenInput.value = '';
      }
    }
    
    hourSelect.addEventListener('change', updateTime);
    minuteSelect.addEventListener('change', updateTime);
    ampmSelect.addEventListener('change', updateTime);
  }
}

// Reservation Form Handler (for modal form)
function handleReservationSubmit(form, nameId, phoneId, emailId, guestsId, dateId, timeId, successMessageSelector) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get time from hidden input (already converted to 24-hour)
    const timeValue = document.getElementById(timeId).value;
    
    if (!timeValue) {
      alert('Please select a time');
      return;
    }
    
    // Get form data
    const formData = {
      id: Date.now(),
      name: document.getElementById(nameId).value,
      phone: document.getElementById(phoneId).value,
      email: document.getElementById(emailId).value,
      guests: document.getElementById(guestsId).value,
      date: document.getElementById(dateId).value,
      time: timeValue,
      createdAt: new Date().toISOString()
    };
    
    // Get existing reservations from localStorage
    let reservations = JSON.parse(localStorage.getItem('amariaReservations') || '[]');
    
    // Add new reservation
    reservations.push(formData);
    
    // Save to localStorage
    localStorage.setItem('amariaReservations', JSON.stringify(reservations));
    
    // Reload reservations list immediately if on reservations page to show the new card
    if (window.location.pathname.includes('reservations.html') || window.location.pathname.endsWith('reservations.html')) {
      loadReservations();
    }
    
    // Close modal immediately
    const modal = document.getElementById('book-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
    
    // Show success message
    const successMessage = document.querySelector(successMessageSelector);
    if (successMessage) {
      successMessage.style.display = 'block';
      form.reset();
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 3000);
    } else {
      // If no success message element, show notification instead
      showNotification('Reservation booked successfully!');
    }
  });
}

// Handle reservation form in modal (on reservations page)
const reservationForm = document.querySelector('#reservation-form');
if (reservationForm) {
  // Setup time inputs for reservations page form
  setupTimeInputs('time-hour', 'time-minute', 'time-ampm', 'time');
  
  handleReservationSubmit(
    reservationForm,
    'name',
    'phone',
    'email',
    'guests',
    'date',
    'time',
    '.success-message'
  );
}

// ============================================
// CUSTOM CONFIRMATION MODAL
// ============================================
function showConfirmModal(callback, message = 'Are you sure you want to cancel the booking?', showFeeWarning = false) {
  const confirmModal = document.getElementById('confirm-modal');
  const confirmYesBtn = document.getElementById('confirm-cancel-yes');
  const confirmNoBtn = document.getElementById('confirm-cancel-no');
  const confirmModalTitle = confirmModal?.querySelector('h2');
  const confirmModalMessage = confirmModal?.querySelector('p');
  
  if (!confirmModal || !confirmYesBtn || !confirmNoBtn) {
    // Fallback to browser confirm if modal elements don't exist
    const confirmed = confirm(message);
    callback(confirmed);
    return;
  }
  
  // Update modal content
  if (confirmModalTitle) {
    confirmModalTitle.textContent = 'Cancel Reservation';
  }
  if (confirmModalMessage) {
    confirmModalMessage.textContent = message;
  }
  
  // Show fee warning notification if applicable
  if (showFeeWarning) {
    showNotification('Cancellation fee will be applied. Cancellations made less than 2 hours before the reservation time are subject to a fee.', 'error');
  }
  
  // Show modal
  confirmModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Handle Yes button
  const handleYes = () => {
    confirmModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    callback(true);
    // Remove event listeners
    confirmYesBtn.removeEventListener('click', handleYes);
    confirmNoBtn.removeEventListener('click', handleNo);
  };
  
  // Handle No button
  const handleNo = () => {
    confirmModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    callback(false);
    // Remove event listeners
    confirmYesBtn.removeEventListener('click', handleYes);
    confirmNoBtn.removeEventListener('click', handleNo);
  };
  
  // Add event listeners
  confirmYesBtn.addEventListener('click', handleYes);
  confirmNoBtn.addEventListener('click', handleNo);
  
  // Close on Escape key
  const handleEscape = (e) => {
    if (e.key === 'Escape' && confirmModal.classList.contains('active')) {
      handleNo();
      document.removeEventListener('keydown', handleEscape);
    }
  };
  document.addEventListener('keydown', handleEscape);
  
  // Close on background click
  const handleBackgroundClick = (e) => {
    if (e.target === confirmModal) {
      handleNo();
      confirmModal.removeEventListener('click', handleBackgroundClick);
    }
  };
  confirmModal.addEventListener('click', handleBackgroundClick);
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'success') {
  // Remove existing notification if any
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;
  
  // Add to body
  document.body.appendChild(notification);
  
  // Show notification with animation
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  // Close button functionality
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  });
  
  // Auto-remove after 4 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.classList.remove('show');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }, 4000);
}

// ============================================
// LOAD AND DISPLAY RESERVATIONS
// ============================================
function loadReservations() {
  const reservationsList = document.getElementById('reservations-list');
  if (!reservationsList) return;
  
  // Get reservations from localStorage
  const reservations = JSON.parse(localStorage.getItem('amariaReservations') || '[]');
  
  // Clear existing content
  reservationsList.innerHTML = '';
  
  if (reservations.length === 0) {
    // Show "No reservations yet" message
    reservationsList.innerHTML = `
      <div class="no-reservations">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
        <p>No reservations yet</p>
        <p class="no-reservations-subtitle">Book a table to see your reservations here</p>
      </div>
    `;
  } else {
    // Sort reservations by date (newest first)
    reservations.sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
    
    // Display each reservation
    reservations.forEach(reservation => {
      const reservationCard = document.createElement('div');
      reservationCard.className = 'reservation-card';
      
      // Format date
      const dateObj = new Date(reservation.date);
      const formattedDate = dateObj.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      
      // Format time (convert from 24-hour to 12-hour with AM/PM)
      const formattedTime = convertTo12Hour(reservation.time);
      
      reservationCard.innerHTML = `
        <div class="reservation-card-header">
          <h3>${reservation.name}</h3>
          <button class="delete-reservation" data-id="${reservation.id}" aria-label="Delete reservation">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="reservation-card-details">
          <div class="reservation-detail-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            <span>${formattedDate} at ${formattedTime}</span>
          </div>
          <div class="reservation-detail-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span>${reservation.guests} ${reservation.guests === '1' ? 'Guest' : 'Guests'}</span>
          </div>
          <div class="reservation-detail-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>${reservation.email}</span>
          </div>
          <div class="reservation-detail-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <span>${reservation.phone}</span>
          </div>
        </div>
      `;
      
      reservationsList.appendChild(reservationCard);
    });
    
    // Add delete functionality
    document.querySelectorAll('.delete-reservation').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = parseInt(this.getAttribute('data-id'));
        const reservations = JSON.parse(localStorage.getItem('amariaReservations') || '[]');
        const reservation = reservations.find(r => r.id === id);
        
        if (!reservation) {
          showNotification('Reservation not found', 'error');
          return;
        }
        
        const reservationDate = reservation.date;
        const reservationTime = reservation.time;
        const reservationDateTimeString = `${reservationDate}T${reservationTime}:00`;
        const reservationDateTime = new Date(reservationDateTimeString);
        const now = new Date();
        const timeDifferenceMs = reservationDateTime.getTime() - now.getTime();
        const hoursDifference = timeDifferenceMs / (1000 * 60 * 60);
        
        let message = 'Are you sure you want to cancel the booking?';
        let showFeeWarning = false;
        
        if (hoursDifference > 0 && hoursDifference < 2) {
          message = 'Cancellation fee will be applied. Are you sure you want to cancel the booking?';
          showFeeWarning = true;
        }
        showConfirmModal((confirmed) => {
          if (confirmed) {
            let updatedReservations = reservations.filter(r => r.id !== id);
            localStorage.setItem('amariaReservations', JSON.stringify(updatedReservations));
            
            showNotification('Your reservation has been canceled');
            loadReservations();
          }
        }, message, showFeeWarning);
      });
    });
  }
}

// Load reservations when page loads
if (window.location.pathname.includes('reservations.html') || window.location.pathname.endsWith('reservations.html')) {
  document.addEventListener('DOMContentLoaded', loadReservations);
}

// ============================================
// MODAL HANDLING
// ============================================
const modal = document.getElementById('book-modal');
const openModalBtn = document.getElementById('open-book-modal');
const closeModalBtn = document.querySelector('.modal-close');

// Open modal when clicking "Book a Table" button
if (openModalBtn) {
  openModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Setup time inputs when modal opens
      setupModalTimeInputs();
    }
  });
}

// Close modal when clicking X
if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

// Close modal when clicking outside
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// Handle "Book a Table" buttons specifically - only intercept these buttons
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a').forEach(link => {
    const href = link.getAttribute('href');
    const linkText = link.textContent.trim().toLowerCase();
    
    // Only handle "Book a Table" buttons - be very specific
    const isBookButton = (linkText === 'book a table' || linkText.includes('book a table')) &&
                         (href === 'reservations.html' || href === '#book-modal' || href?.includes('reservations'));
    
    const isNavLink = link.classList.contains('nav-link') && !link.classList.contains('btn-primary');
    
    if (isBookButton && !isNavLink) {
      link.addEventListener('click', (e) => {
        const isReservationsPage = window.location.pathname.includes('reservations.html') || 
                                   window.location.pathname.endsWith('reservations.html') ||
                                   window.location.href.includes('reservations.html');
        
        if (isReservationsPage || href === '#book-modal') {
          e.preventDefault();
          const modal = document.getElementById('book-modal');
          if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            setupModalTimeInputs();
            setMinimumDate();
          }
        } else {
          e.preventDefault();
          sessionStorage.setItem('openBookingModal', 'true');
          window.location.href = 'reservations.html';
        }
      });
    }
  });
});

// Check if we should open modal after page load
if (sessionStorage.getItem('openBookingModal') === 'true') {
  sessionStorage.removeItem('openBookingModal');
  setTimeout(() => {
    const modal = document.getElementById('book-modal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      setupModalTimeInputs();
      setMinimumDate();
    }
  }, 300);
}

// Setup time inputs when modal opens
function setupModalTimeInputs() {
  const modalForm = document.getElementById('reservation-form-modal');
  if (modalForm) {
    setupTimeInputs('time-hour-modal', 'time-minute-modal', 'time-ampm-modal', 'time-modal');
    setMinimumDate();
    // Setup email validation for modal email input
    setupEmailValidation('email-modal');
    // Setup phone validation for modal phone input
    setupPhoneValidation('phone-modal');
  }
}

// Handle modal form submission
const modalForm = document.getElementById('reservation-form-modal');
if (modalForm) {
  setupModalTimeInputs();
  
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const timeValue = document.getElementById('time-modal').value;
    
    if (!timeValue) {
      alert('Please select a time');
      return;
    }
    
    const formData = {
      id: Date.now(),
      name: document.getElementById('name-modal').value,
      phone: document.getElementById('phone-modal').value,
      email: document.getElementById('email-modal').value,
      guests: document.getElementById('guests-modal').value,
      date: document.getElementById('date-modal').value,
      time: timeValue,
      createdAt: new Date().toISOString()
    };
    
    let reservations = JSON.parse(localStorage.getItem('amariaReservations') || '[]');
    reservations.push(formData);
    localStorage.setItem('amariaReservations', JSON.stringify(reservations));
    const modal = document.getElementById('book-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
    
    // Show success message
    const successMessage = document.getElementById('success-message-modal');
    if (successMessage) {
      successMessage.style.display = 'block';
      modalForm.reset();
      
      // Hide success message after 2 seconds, then navigate
      setTimeout(() => {
        successMessage.style.display = 'none';
        window.location.href = 'reservations.html';
      }, 2000);
    } else {
      showNotification('Reservation booked successfully!');
      setTimeout(() => {
        window.location.href = 'reservations.html';
      }, 1000);
    }
  });
}
// Contact Form
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
  });
}
