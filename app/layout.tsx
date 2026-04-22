import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Marte Studio — Agencia de Marketing",
  description:
    "Agencia de marketing que combina estrategia, diseño y tecnología. Páginas web premium, gestión de redes sociales y pauta publicitaria para que tu marca despegue.",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/app-icon.png",
  },
};

// Inline script that Webflow injects to add "w-mod-js" class on <html>.
// Required for the visibility-until-interactions style hook to work.
const WF_JS_CLASS_SCRIPT = `!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-wf-page="69e5380f7c2c4e30eb0a8149"
      data-wf-site="69e5380e7c2c4e30eb0a8106"
      data-wf-status="1"
    >
      <head>
        <link
          href="/css/marte-studio-6d1ba3.webflow.shared.f09e08fac.css"
          rel="stylesheet"
          type="text/css"
        />
        {/* Overrides de Marte Studio: se cargan DESPUÉS del CSS original
            para que nuestros estilos (branding, subtítulo STUDIO, form de
            contacto, etc.) ganen sobre los de Webflow. */}
        <link
          href="/css/marte-studio-overrides.css"
          rel="stylesheet"
          type="text/css"
        />
        {/* Forzamos w-mod-ix3 desde el arranque porque removimos la intro;
            de lo contrario el contenido quedaría visibility:hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              WF_JS_CLASS_SCRIPT +
              `document.documentElement.classList.add("w-mod-ix3");`,
          }}
        />
      </head>
      <body>
        {children}

        {/*
          Scripts originales del export de Webflow, en el mismo orden que el
          index original los carga. `strategy="beforeInteractive"` hace que
          Next.js los inyecte en el HTML inicial, de forma que:
            1. Se ejecutan en orden (jquery → webflow runtime → webflow-script
               → gsap → splittext → scrolltrigger).
            2. El evento `window.load` dispara DESPUÉS de que todos terminen
               de cargar, que es cuando webflow-script.js registra las
               animaciones GSAP/ScrollTrigger sobre el DOM.
        */}
        <Script
          src="/js/jquery.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/js/webflow.schunk.721c7810332062c0.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/js/webflow-script.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/js/gsap.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/js/splittext.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/js/scrolltrigger.min.js"
          strategy="beforeInteractive"
        />

        {/*
          Auto-click al botón "Start Exploring" una vez que todo se cargó.
          Webflow ancla la timeline de revelado del hero (letras, líneas,
          SCROLL DOWN, orbit, etc.) al click de ese botón. Como ocultamos
          la intro visualmente, el usuario no la ve, pero el evento de
          click sí dispara la timeline y todo se revela.
        */}
        <Script
          id="auto-skip-intro"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                function autoStart() {
                  var btn = document.querySelector('[data-page-load-animation="button"]');
                  if (btn) btn.click();
                }
                function schedule() {
                  // Pequeño delay para que Webflow IX3 registre su click handler.
                  setTimeout(autoStart, 100);
                }
                if (document.readyState === 'complete') {
                  schedule();
                } else {
                  window.addEventListener('load', schedule);
                }
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
