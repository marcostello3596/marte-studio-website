/**
 * Home — Marte Studio marketing agency landing page.
 *
 * Basado en el export original de Webflow (NOVA Mars). Se mantiene el
 * `.nova-fixed-wrapper` oculto para que Webflow IX3 dispare su timeline
 * (y se revelen los títulos/copys con GSAP + SplitText), pero el usuario
 * nunca lo ve. El contenido y los textos fueron reemplazados por los de
 * la agencia Marte Studio.
 *
 * Este es un Server Component: el HTML sale inline en el SSR, los scripts
 * se cargan con strategy="beforeInteractive" desde layout.tsx, y el
 * auto-click del botón de intro dispara las animaciones de revelado.
 */

const BODY_HTML = `
<div class="page-wrapper">
  <div class="prevent-flicker-page-overlay"></div>
  <div class="main-wrapper">
    <div class="background-noise"></div>

    <!-- INTRO — kept in the DOM so Webflow IX3 fires its onload timeline,
         but visually hidden (opacity 0 + pointer-events none). An inline
         script at the end of body auto-clicks the button on window.load. -->
    <div class="nova-fixed-wrapper" style="opacity:0;pointer-events:none;z-index:-1;">
      <div class="page-load-animation-content">
        <div class="page-load-text">Loading Mars...</div>
        <div class="page-load-button-wrapper">
          <button type="button" aria-label="Start Exploring" data-page-load-animation="button" class="button">
            <div>Start Exploring</div>
          </button>
        </div>
      </div>
    </div>

    <section class="section-stage-orbit">
      <div class="stage-wrapper">
        <div class="stage-info-banner">
          <div class="copy-small">MARTE STUDIO</div>
          <div class="copy-small">Agencia de Marketing</div>
        </div>
        <div class="stage-content-wrapper">
          <h1 class="intro-title ms-intro-title">Marte</h1>
          <div class="ms-studio-subtitle">STUDIO</div>
          <div class="intro-copy-description-wrapper">
            <div class="intro-copy">Somos una agencia de marketing que combina estrategia, diseño y tecnología. Páginas web premium, gestión de redes y pauta publicitaria — todo para que tu marca despegue.</div>
            <div class="scroll-down-info">Scroll down</div>
          </div>
        </div>
        <div class="stage-info-banner is-end">
          <div class="copy-small">Sol 63</div>
          <div class="copy-small">2026</div>
        </div>
      </div>

      <div class="orbit-content-wrapper">
        <div class="mars-sticky">
          <div class="orbit-mars-wrapper">
            <img class="orbit-mars-image"
                 src="/images/mars-highres.webp"
                 alt="Mars"
                 sizes="(max-width: 1800px) 100vw, 1800px"
                 loading="eager"
                 fetchpriority="high"
                 srcset="/images/712391331781e1907434a25a0de4564a_mars-highres-p-500.webp 500w, /images/712391331781e1907434a25a0de4564a_mars-highres-p-800.webp 800w, /images/712391331781e1907434a25a0de4564a_mars-highres-p-1080.webp 1080w, /images/712391331781e1907434a25a0de4564a_mars-highres-p-1600.webp 1600w, /images/mars-highres.webp 1800w" />
          </div>
        </div>

        <div class="orbit-pre-title-wrapper">
          <h2 data-fade-in-stagger="word" class="orbit-pre-title-text">Un viaje hacia el futuro de tu marca</h2>
          <div class="orbit-stones-wrapper">
            <img src="/images/stone.webp" loading="lazy" alt="A dark stone" class="orbit-stone is-1"/>
            <img src="/images/stone.webp" loading="lazy" alt="A dark stone" class="orbit-stone is-3"/>
            <img src="/images/stone.webp" loading="lazy" alt="A dark stone" class="orbit-stone is-2"/>
            <img src="/images/stone.webp" loading="lazy" alt="A dark stone" class="orbit-stone is-5"/>
            <img src="/images/stone.webp" loading="lazy" alt="A dark stone" class="orbit-stone is-6"/>
          </div>
        </div>

        <div class="orbit-size">
          <div class="orbit-sticky">
            <div class="orbit-circle-wrapper">
              <div class="orbit-circle is-1">
                <div class="orbit-earth-wrapper">
                  <img sizes="(max-width: 1100px) 100vw, 1100px"
                       srcset="/images/earth.webp 500w, /images/earth.webp 800w, /images/earth.webp 1080w, /images/earth.webp 1100w"
                       alt=""
                       src="/images/earth.webp"
                       class="full-width" />
                </div>
              </div>
              <div class="orbit-circle is-2"></div>
              <div class="orbit-circle is-3"></div>
              <div class="orbit-circle is-4"></div>
              <div class="orbit-circle is-5"></div>
            </div>
          </div>
        </div>

        <div class="orbit-chapter-description-wrapper">
          <div data-fade-in="element" class="chapter-description-wrapper">
            <h2 class="heading-style-h3">De la <br/>Tierra a <br/>Marte</h2>
            <p class="copy-medium">Construimos páginas web premium, gestionamos tus redes sociales con estrategia y diseño, y potenciamos tu marca con pauta publicitaria que convierte. <br/>No diseñamos por diseñar: cada pieza está pensada para que tu negocio crezca.</p>
            <div class="ask-nova-button">
              <a href="#contacto" aria-label="¿Qué podemos hacer por vos?" class="button full-width ms-services-button">
                <div>¿Qué podemos hacer por vos?</div>
              </a>
            </div>
          </div>
          <div class="orbit-chapter-bg-gradient"></div>
        </div>

        <div class="orbit-gradient-end"></div>
      </div>
    </section>

    <section class="section-dust">
      <div class="page-padding">
        <div class="dust-text-block-wrapper">
          <div data-fade-in-stagger="word" class="dust-text-block">Tu marca merece brillar<br/>como una <span class="dust-text-span">estrella</span>en el <span class="dust-text-span">universo</span> digital</div>
        </div>
      </div>
      <div data-parallax-animation="image" class="hero-image-wrapper">
        <div class="image-gradient-top"></div>
        <img src="/images/mars-astronaut.webp"
             loading="lazy"
             sizes="(max-width: 1536px) 100vw, 1536px"
             srcset="/images/mars-astronaut.webp 500w, /images/mars-astronaut.webp 800w, /images/mars-astronaut.webp 1080w, /images/mars-astronaut.webp 1536w"
             alt=""
             class="hero-image" />
        <img src="/images/3cc8ad24-b19f-45f6-a3cf-ff04c4c08e02.webp"
             loading="lazy"
             sizes="(max-width: 1536px) 100vw, 1536px"
             srcset="/images/3cc8ad24-b19f-45f6-a3cf-ff04c4c08e02.webp 500w, /images/3cc8ad24-b19f-45f6-a3cf-ff04c4c08e02.webp 800w, /images/3cc8ad24-b19f-45f6-a3cf-ff04c4c08e02.webp 1080w, /images/3cc8ad24-b19f-45f6-a3cf-ff04c4c08e02.webp 1536w"
             alt=""
             class="hero-image" />
      </div>
    </section>

    <!-- Contact section (Marte Studio addition) -->
    <section id="contacto" class="ms-contact-section">
      <div class="ms-contact-inner">
        <div class="ms-contact-banner">
          <div class="copy-small">MARTE STUDIO</div>
          <div class="copy-small">Contacto</div>
        </div>

        <h2 class="ms-contact-heading">¿Listo para poner tu marca en órbita?</h2>
        <p class="ms-contact-sub">Contanos sobre tu proyecto. Respondemos en menos de 24 horas.</p>

        <form class="ms-contact-form" onsubmit="event.preventDefault(); var f=this; var btn=f.querySelector('button'); btn.textContent='Enviado ✓'; btn.disabled=true; console.log('Marte Studio form', { nombre: f.nombre.value, email: f.email.value, empresa: f.empresa.value, mensaje: f.mensaje.value });">
          <div class="ms-field">
            <label for="ms-nombre">Nombre</label>
            <input id="ms-nombre" name="nombre" type="text" required placeholder="Tu nombre" autocomplete="name" />
          </div>

          <div class="ms-field">
            <label for="ms-email">Email</label>
            <input id="ms-email" name="email" type="email" required placeholder="tu@email.com" autocomplete="email" />
          </div>

          <div class="ms-field">
            <label for="ms-empresa">Empresa <span class="ms-optional">(opcional)</span></label>
            <input id="ms-empresa" name="empresa" type="text" placeholder="Nombre de tu empresa" autocomplete="organization" />
          </div>

          <div class="ms-field">
            <label for="ms-mensaje">Contanos sobre tu proyecto</label>
            <textarea id="ms-mensaje" name="mensaje" rows="5" required placeholder="¿Qué necesitás? ¿Web, redes, pauta…?"></textarea>
          </div>

          <button type="submit" class="ms-submit-btn">
            <span class="ms-submit-text">[ Despegar ]</span>
            <span>Enviar mensaje</span>
          </button>
        </form>

        <div class="ms-footer">
          <div class="copy-small">© 2026 Marte Studio</div>
          <div class="copy-small">Estrategia · Diseño · Tecnología</div>
        </div>
      </div>
    </section>

  </div>
</div>
`;
// NOTE: the auto-click script that skips the intro lives in layout.tsx —
// inline <script> tags injected via dangerouslySetInnerHTML do NOT execute
// per HTML5 spec, so we add a real <script> tag through React in layout.tsx.

export default function Home() {
  return (
    <div
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: BODY_HTML }}
    />
  );
}
