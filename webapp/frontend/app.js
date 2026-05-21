document.addEventListener('DOMContentLoaded', () => {
    const API_URL = '/api';

    // Load testimonials if on testimonials page
    const testimonialsContainer = document.getElementById('testimonials-list');
    if (testimonialsContainer) {
        fetch(`${API_URL}/testimonials`)
            .then(res => res.json())
            .then(data => {
                if (data.data && data.data.length > 0) {
                    testimonialsContainer.innerHTML = data.data.map(t => `
                        <div class="card testimonial-card">
                            <div class="stars">★★★★★</div>
                            <h3 class="headline-md" style="color: var(--on-surface);">"${t.tag || 'Excelente'}"</h3>
                            <p class="body-md">"${t.content}"</p>
                            <div class="author-info" style="margin-top: 16px;">
                                <strong>${t.author}</strong><br>
                                <span class="caption" style="color: var(--on-surface-variant);">${t.petInfo}</span>
                            </div>
                        </div>
                    `).join('');
                }
            })
            .catch(err => console.error('Error fetching testimonials:', err));
    }

    // Handle contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                petName: document.getElementById('petName').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            fetch(`${API_URL}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            .then(res => res.json())
            .then(data => {
                alert('Mensaje enviado correctamente. Nos comunicaremos contigo a la brevedad.');
                contactForm.reset();
            })
            .catch(err => console.error('Error submitting form:', err));
        });
    }

    // Handle simple appointments buttons
    const appointmentButtons = document.querySelectorAll('.btn-cta, .btn-primary');
    appointmentButtons.forEach(btn => {
        if(btn.textContent.includes('Agendar') || btn.textContent.includes('Reservar')) {
            btn.addEventListener('click', (e) => {
                // If it's a link to a form, let it go, otherwise intercept
                if (btn.tagName === 'A' && btn.getAttribute('href') !== '#') return;
                
                e.preventDefault();
                const service = btn.getAttribute('data-service') || 'Consulta General';
                fetch(`${API_URL}/appointments`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ service, details: 'Quick request from UI' })
                })
                .then(res => res.json())
                .then(data => alert(`Solicitud de cita para ${service} enviada.`))
                .catch(err => console.error('Error:', err));
            });
        }
    });
});
