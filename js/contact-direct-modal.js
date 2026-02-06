/* ========================================
   MODAL DE CONTACTO DIRECTO - JAVASCRIPT
   Manejo de apertura, cierre e interacciones
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
  
  // ===== ELEMENTOS DEL DOM =====
  const backdrop = document.getElementById('contact-modal-backdrop');
  const container = document.getElementById('contact-modal-container');
  const closeBtn = document.getElementById('contact-modal-close');
  const openBtns = document.querySelectorAll('[data-open-contact-modal]');
  const optionBtns = document.querySelectorAll('.contact-option-btn');

  // Validar que existan los elementos esenciales
  if (!backdrop || !container) {
    console.warn('⚠️ Elementos del modal de contacto directo no encontrados. Se omitirá la inicialización en esta página.');
    // Pero registrar fallback por delegación para los botones que existan
    if (openBtns && openBtns.length > 0) {
      document.addEventListener('click', function(e){
        const btn = e.target.closest && e.target.closest('[data-open-contact-modal]');
        if (btn) {
          e.preventDefault(); e.stopPropagation();
          // Si no hay DOM para el modal, redirigir a WhatsApp como fallback
          const wa = 'https://wa.me/34632367168?text=' + encodeURIComponent('Hola Paco, quiero contactar directamente.');
          window.open(wa, '_blank');
        }
      });
    }
    return;
  }

  let selectedMethod = null;

  // ===== FUNCIONES =====

  /**
   * Abre el modal
   */
  function openModal() {
    backdrop.classList.remove('contact-modal-hidden');
    container.classList.remove('contact-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    container.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Cerrar menú móvil si está abierto (usar API global si existe)
    if (window.pacozomMenu && typeof window.pacozomMenu.closeMenu === 'function') {
      try { window.pacozomMenu.closeMenu(); } catch(e){ /* ignore */ }
    } else {
      const mainMenu = document.querySelector('.main-menu');
      const menuToggleBtn = document.querySelector('.menu-toggle-btn');
      if (mainMenu && mainMenu.classList.contains('menu-open')) {
        mainMenu.classList.remove('menu-open');
        if (menuToggleBtn) {
          menuToggleBtn.classList.remove('active');
        }
      }
    }
    
    // Focus en el campo de servicio si existe, sino en el primer botón
    const serviceSelect = document.getElementById('contact-service');
    if (serviceSelect) {
      setTimeout(() => serviceSelect.focus(), 100);
    } else if (optionBtns.length > 0) {
      setTimeout(() => optionBtns[0].focus(), 100);
    }
  }

  /**
   * Cierra el modal
   */
  function closeModal() {
    backdrop.classList.add('contact-modal-hidden');
    container.classList.add('contact-modal-hidden');
    backdrop.setAttribute('aria-hidden', 'true');
    container.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
    resetSelection();
  }

  /**
   * Resetea la selección y el formulario
   */
  function resetSelection() {
    selectedMethod = null;
    optionBtns.forEach(btn => btn.classList.remove('active'));
    
    // Resetear formulario
    const serviceSelect = document.getElementById('contact-service');
    const detailsTextarea = document.getElementById('contact-details');
    const charCount = document.getElementById('char-count');
    const validationMsg = document.getElementById('contact-validation-msg');
    
    if (serviceSelect) serviceSelect.value = '';
    if (detailsTextarea) detailsTextarea.value = '';
    if (charCount) charCount.textContent = '0';
    if (validationMsg) {
      validationMsg.textContent = '';
      validationMsg.className = 'contact-validation-msg';
    }
  }

  /**
   * Ejecuta la acción según el método de contacto
   */
  function executeContact(method) {
    // Validar que haya servicio seleccionado
    const serviceSelect = document.getElementById('contact-service');
    const detailsTextarea = document.getElementById('contact-details');
    const validationMsg = document.getElementById('contact-validation-msg');
    
    if (!serviceSelect || serviceSelect.value === '') {
      // Mostrar error
      if (validationMsg) {
        validationMsg.textContent = '⚠️ Por favor selecciona un servicio antes de contactar';
        validationMsg.className = 'contact-validation-msg error';
        
        // Shake animation
        if (serviceSelect) {
          serviceSelect.classList.add('shake');
          setTimeout(() => serviceSelect.classList.remove('shake'), 600);
        }
      }
      return;
    }
    
    const phoneNumber = '34632367168'; // Sin +
    const email = 'pacozom@hotmail.com';
    const telegramUser = 'pacozom';
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text.replace(/[🛒📱🎓💡🏷️🔍📱]/g, '').trim();
    const details = detailsTextarea ? detailsTextarea.value.trim() : '';
    
    // Construir mensaje mejorado
    let message = `Hola Paco, me gustaría conectar contigo.\n\n📌 Servicio: ${serviceName}`;
    if (details) {
      message += `\n💬 Detalles: ${details}`;
    }
    message += '\n\n¿Podemos conversar? Gracias.';
    
    let encodedMsg = encodeURIComponent(message);
    let url = '';

    switch (method) {
      case 'whatsapp':
        url = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
        break;
      case 'email':
        const subject = encodeURIComponent('Solicitud de contacto - ' + serviceName);
        const body = encodeURIComponent(message);
        url = `mailto:${email}?subject=${subject}&body=${body}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=&text=${encodedMsg}`;
        break;
    }

    if (url) {
      // Mostrar mensaje de éxito
      if (validationMsg) {
        validationMsg.textContent = '✅ Abriendo ' + method.toUpperCase() + '...';
        validationMsg.className = 'contact-validation-msg success';
      }

      console.log('Contact direct ->', method, url);
      try {
        const w = window.open(url, '_blank', 'noopener,noreferrer');
        if (!w) {
          console.warn('window.open blocked, fallback to location.href');
          window.location.href = url;
        }
      } catch (err) {
        console.error('Error opening URL', err);
        window.location.href = url;
      }

      // Cierra el modal tras enviar
      setTimeout(() => closeModal(), 500);
    }
  }

  // ===== EVENT LISTENERS =====

  // Actualizar contador de caracteres
  const detailsTextarea = document.getElementById('contact-details');
  if (detailsTextarea) {
    detailsTextarea.addEventListener('input', function () {
      const charCount = document.getElementById('char-count');
      const currentLength = this.value.length;
      
      if (charCount) {
        charCount.textContent = currentLength;
      }
      
      // Cambiar color según cantidad de caracteres
      if (currentLength >= 190) {
        this.classList.add('near-limit');
        this.classList.add('at-limit');
      } else if (currentLength >= 150) {
        this.classList.add('near-limit');
        this.classList.remove('at-limit');
      } else {
        this.classList.remove('near-limit');
        this.classList.remove('at-limit');
      }
    });
  }

  // Abrir modal al hacer click en los botones
  if (openBtns && openBtns.length > 0) {
    openBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openModal();
      });
    });
  }

  // Cerrar modal (si existe el botón/backdrop)
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Seleccionar opción de contacto
  optionBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const method = this.getAttribute('data-contact-method');
      
      // Toggle active state
      optionBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedMethod = method;

      // Ejecutar contacto inmediatamente
      setTimeout(() => executeContact(method), 300);
    });

    // Soporte para navegación por teclado
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // Cerrar con tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!backdrop.classList.contains('contact-modal-hidden')) {
        closeModal();
      }
    }
  });

  // Cerrar modal si se hace click fuera del contenedor (en el backdrop)
  // Pero no interferir con clics en elementos del modal
  container.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // Soporte para dispositivos táctiles
  let touchStartX = 0;
  container.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  });

  container.addEventListener('touchend', function (e) {
    const touchEndX = e.changedTouches[0].clientX;
    // Si desliza más de 100px hacia la izquierda, cierra
    if (touchStartX - touchEndX > 100) {
      closeModal();
    }
  });

  // Prevenir scroll del body cuando el modal está abierto
  window.addEventListener('scroll', function () {
    if (!backdrop.classList.contains('contact-modal-hidden')) {
      window.scrollTo(0, 0);
    }
  });
});
