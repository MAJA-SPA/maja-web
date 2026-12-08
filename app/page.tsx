/* eslint-disable @next/next/no-img-element */
import ContactForm from "@/components/ContactForm";
import Motion from "@/components/Motion";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <main>
      <Motion />
<div style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif', color: '#E6ECF5', background: '#070B14', minHeight: '100vh' }}>

<div style={{ position: 'sticky', top: '0', zIndex: 20, background: '#070B14', color: '#E6ECF5', borderBottom: '1px solid #1A2440' }}>
<nav style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
<a href="#inicio" aria-label="MAJA, inicio" style={{ display: 'flex', alignItems: 'center' }}><img src="/maja-logo.svg" alt="MAJA" width={69} height={30} style={{ height: '30px', display: 'block' }} /></a>
<div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px', fontSize: '15px' }}>
<a href="#servicios" className="nav-link" style={{ color: '#A9B6CB', textDecoration: 'none' }}>Servicios</a>
<a href="#casos" className="nav-link" style={{ color: '#A9B6CB', textDecoration: 'none' }}>Casos</a>
<a href="#como" className="nav-link" style={{ color: '#A9B6CB', textDecoration: 'none' }}>Cómo trabajamos</a>
<a href="#precios" className="nav-link" style={{ color: '#A9B6CB', textDecoration: 'none' }}>Precios</a>
<a href="#preguntas" className="nav-link" style={{ color: '#A9B6CB', textDecoration: 'none' }}>Preguntas</a>
<a className="btn-primary" href="#contacto" style={{ background: '#3EE6F5', color: '#041016', textDecoration: 'none', fontWeight: 600, padding: '12px 18px', borderRadius: '8px' }}>Agenda un diagnóstico</a>
</div>
</nav>
</div>
<header style={{ background: '#070B14', color: '#E6ECF5', borderBottom: '1px solid #1A2440' }}>

<section id="inicio" style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 88px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
<div data-hero="" style={{ flex: '999 1 520px', minWidth: '0' }}>
<p style={{ margin: '0 0 16px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>De Arica a Punta Arenas</p>
<h1 style={{ margin: '0', fontSize: 'clamp(38px, 7vw, 56px)', lineHeight: 1.05, fontWeight: 700 }}>Soluciones digitales <span style={{ color: '#3EE6F5' }}>con mirada de mantenimiento</span></h1>
<p style={{ margin: '24px 0 0', fontSize: '19px', lineHeight: 1.55, color: '#A9B6CB', maxWidth: '560px' }}>Creamos apps y páginas web a medida para contratistas mineros y pymes de todo Chile. Menos papel, menos pérdidas y toda tu operación en el celular.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '32px' }}>
<a className="btn-primary" href="#contacto" style={{ background: '#3EE6F5', color: '#041016', textDecoration: 'none', fontWeight: 600, padding: '16px 24px', borderRadius: '8px', fontSize: '16px' }}>Pide tu diagnóstico gratis</a>
<a href="#casos" className="btn-ghost" style={{ border: '1px solid #3EE6F5', color: '#3EE6F5', textDecoration: 'none', fontWeight: 600, padding: '15px 24px', borderRadius: '8px', fontSize: '16px' }}>Ver casos reales</a>
</div>
</div>
<div style={{ flex: '1 1 360px', minWidth: '0', background: '#0E1525', color: '#E6ECF5', border: '1px solid #26324F', borderRadius: '16px', padding: '24px', boxSizing: 'border-box' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<p style={{ margin: '0', fontWeight: 600, fontSize: '16px' }}>Pañol · EPP</p>
<span style={{ fontSize: '12px', fontWeight: 600, color: '#FBBF6A', background: '#2A2111', border: '1px solid #5C4416', padding: '4px 10px', borderRadius: '999px' }}>2 en stock crítico</span>
</div>
<div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px', fontSize: '14px' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: '#131C30', borderRadius: '8px' }}><span>Guantes de cabritilla</span><strong style={{ color: '#FBBF6A' }}>4 pares</strong></div>
<div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: '#131C30', borderRadius: '8px' }}><span>Lentes claros</span><strong style={{ color: '#FBBF6A' }}>6 unid.</strong></div>
<div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: '#131C30', borderRadius: '8px' }}><span>Llave torque 1/2" · #0147</span><strong style={{ color: '#3EE6F5' }}>Prestada</strong></div>
<div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 14px', background: '#131C30', borderRadius: '8px' }}><span>Esmeril angular · #0212</span><strong style={{ color: '#4ADE80' }}>Disponible</strong></div>
</div>
<p style={{ margin: '16px 0 0', fontSize: '12px', color: '#7F8DA6' }}>Aviso enviado por correo a bodega y supervisión</p>
</div>
</section>
</header>

<section data-reveal="" style={{ background: '#0B1120', borderTop: '1px solid #1A2440', borderBottom: '1px solid #1A2440' }}>
<div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', gap: '16px 48px', justifyContent: 'space-between', fontSize: '15px', color: '#A9B6CB' }}>
<span><strong style={{ color: '#E6ECF5' }}>Terreno minero e ingeniería industrial</strong> que programan</span>
<span><strong style={{ color: '#E6ECF5' }}>Sin cobro por usuario</strong>, tecnología según tu presupuesto</span>
<span><strong style={{ color: '#E6ECF5' }}>Soporte mensual</strong> y mejoras continuas</span>
<span><strong style={{ color: '#E6ECF5' }}>Todo Chile</strong>, en línea y en terreno</span>
</div>
</section>

<section data-reveal="" id="servicios" style={{ maxWidth: '1200px', margin: '0 auto', padding: '88px 24px 40px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Servicios</p>
<h2 style={{ margin: '8px 0 0', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>Resolvemos problemas, no vendemos programas</h2>
<h3 style={{ margin: '48px 0 20px', fontSize: '22px', color: '#E6ECF5' }}>Mantenimiento y minería</h3>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 700, fontFamily: 'var(--font-grotesk), sans-serif' }}>01</p><h3 style={{ margin: '8px 0 8px', fontSize: '20px', color: '#E6ECF5' }}>Control de pañol e inventario</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB' }}>Sabes en todo momento qué herramienta tiene cada trabajador y qué EPP queda en bodega. Te avisa antes de que algo se acabe.</p></div>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 700, fontFamily: 'var(--font-grotesk), sans-serif' }}>02</p><h3 style={{ margin: '8px 0 8px', fontSize: '20px', color: '#E6ECF5' }}>Personal y acreditación</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB' }}>Sabes quién puede subir a faena hoy: cursos, exámenes y documentos al día, con aviso 30 días antes de que venzan.</p></div>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 700, fontFamily: 'var(--font-grotesk), sans-serif' }}>03</p><h3 style={{ margin: '8px 0 8px', fontSize: '20px', color: '#E6ECF5' }}>Órdenes de trabajo y mantención preventiva</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB' }}>Cada trabajo queda registrado desde el celular con fotos, y el sistema te recuerda cuándo le toca mantención a cada máquina.</p></div>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 700, fontFamily: 'var(--font-grotesk), sans-serif' }}>04</p><h3 style={{ margin: '8px 0 8px', fontSize: '20px', color: '#E6ECF5' }}>Postulación de trabajadores</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB' }}>Los postulantes mandan datos, tallas, CV y carnet desde el celular, y RR.HH. los recibe ordenados, sin correos sueltos.</p></div>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 700, fontFamily: 'var(--font-grotesk), sans-serif' }}>05</p><h3 style={{ margin: '8px 0 8px', fontSize: '20px', color: '#E6ECF5' }}>Revisiones e inspecciones en el celular</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB' }}>El check de equipos antes de usarlos, las 5S y las inspecciones se llenan en terreno con fotos y firma. Adiós al papel.</p></div>
</div>
<h3 style={{ margin: '48px 0 8px', fontSize: '22px', color: '#E6ECF5' }}>Paradas de planta</h3>
<p style={{ margin: '0 0 20px', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.55, maxWidth: '760px' }}>Para empresas que prestan servicio a mineras en mantenciones mayores: cientos de personas, pocos días y el mandante pidiendo avance diario.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Semáforo "listo para subir"</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Exámenes, cursos, inducción, EPP, pasajes y alojamiento de cada trabajador en un solo lugar.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: rojo, le falta el examen de altura, y lo ves una semana antes.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Informe diario armado con IA</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Los supervisores mandan fotos y notas de voz; sale el informe con avance, fotos e incidentes.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: a las 20:00 el mandante lo recibe sin que nadie lo haya escrito.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Tablero de la parada en vivo</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Avance de cada frente de trabajo contra el plan, en la TV del contenedor y en tu celular.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: "Chancador 62 % (plan 70 %)" aparece en rojo.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Herramientas que suben y bajan</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Cada herramienta con código QR al subir a faena y cuadratura automática al cierre.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: al cerrar ves que faltan 3 llaves y quién las tenía.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Kits de EPP por persona</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Bodega arma una bolsa con nombre y la talla correcta para cada trabajador antes de viajar.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: cero overoles de talla equivocada en faena.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Horas trabajadas sin discusión</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Horas por trabajador y por frente desde el celular, firmadas por el supervisor.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: la planilla para facturar sale lista el último día.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Charla de 5 minutos digital</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Firma en el celular con foto del grupo; la IA sugiere la charla según la tarea del día.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: "trabajo en altura" para el frente de correas.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Libro de calidad automático</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Fotos antes y después y registros de cada equipo intervenido, unidos al cerrar.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: el cliente recibe el PDF ordenado por equipo el día del cierre.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><h3 style={{ margin: '0 0 8px', fontSize: '18px', color: '#E6ECF5' }}>Cotiza la próxima con datos reales</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>La IA resume lo aprendido y las horas reales de cada parada.</p><p style={{ margin: '12px 0 0', fontSize: '13px', color: '#3EE6F5' }}>Ej.: tu próxima licitación se calcula con números, no a ojo.</p></div>
</div>
<h3 style={{ margin: '48px 0 20px', fontSize: '22px', color: '#E6ECF5' }}>Pymes: comida, ropa, accesorios y más</h3>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Todas las pymes</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Página web o landing</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Con WhatsApp, mapa y formulario de contacto.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Comida · ropa · accesorios</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Catálogo con pedido a WhatsApp</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Tu cliente arma el carrito y el pedido te llega listo, con tallas y total.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Con IA</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Fotos de producto de estudio</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Fotos del celular convertidas en fotos profesionales, con fondos, escenas y modelos virtuales.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Con IA</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Videos para Reels y TikTok</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Videos cortos hechos a partir de las fotos de tus productos.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Con IA</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Asistente de ventas 24/7</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Responde precios, stock, tallas y despacho en WhatsApp o Instagram, incluso de noche.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Con IA</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Contenido mensual para redes</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Calendario, textos y diseños listos para publicar todo el mes.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Todas las pymes</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Marca express en 72 horas</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Nombre, logo, colores, eslogan y plantillas para redes.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Todas las pymes</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Fidelización digital</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Tarjeta de cliente frecuente en el celular, cupones y saludo de cumpleaños.</p></div>
<div style={{ flex: '1 1 340px', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 8px', fontSize: '12px', fontWeight: 600, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '1px' }}>Con IA</p><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>Ventas y stock con resumen semanal</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Qué se vendió, qué reponer y qué promocionar, escrito por IA cada lunes.</p></div>
</div>
<h3 style={{ margin: '48px 0 20px', fontSize: '22px', color: '#E6ECF5' }}>Una idea estrella para cada rubro</h3>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Comida</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Fotos de platos que dan hambre, pedido por WhatsApp y la promo del día escrita según lo que queda en cocina.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Ropa</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Tus prendas sobre modelos virtuales, guía de tallas interactiva y un lookbook nuevo cada mes.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Accesorios de teléfono</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Buscador "elige tu modelo" que muestra solo las fundas, micas y cargadores compatibles.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Ferretería y repuestos</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Tu cliente manda la foto de su lista de materiales y recibe la cotización armada.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Belleza y estética</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Reservas en línea con recordatorio automático y galería de antes y después.</p></div>
<div style={{ flex: '1 1 340px', background: '#101A30', border: '1px solid #26324F', borderRadius: '12px', padding: '24px', boxSizing: 'border-box' }}><p style={{ margin: '0 0 6px', color: '#3EE6F5', fontWeight: 600, fontSize: '14px' }}>Talleres y servicios</p><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Cotizador instantáneo y seguimiento del trabajo por WhatsApp.</p></div>
</div>
</section>

<section data-reveal="" id="casos" style={{ maxWidth: '1200px', margin: '0 auto', padding: '72px 24px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Casos reales</p>
<h2 style={{ margin: '8px 0 40px', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>Ya funcionando en terreno</h2>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 260px', background: '#101A30', color: '#E6ECF5', border: '1px solid #26324F', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', fontSize: '13px', color: '#3EE6F5', fontWeight: 600 }}>Empresa de mantenimiento industrial</p><h3 style={{ margin: '10px 0 10px', fontSize: '21px' }}>App de pañol</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Herramientas y EPP controlados con precintos del 001 al 1000, perfiles de acceso y alertas por correo. La usan los pañoleros a diario.</p></div>
<div style={{ flex: '1 1 260px', background: '#101A30', color: '#E6ECF5', border: '1px solid #26324F', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', fontSize: '13px', color: '#3EE6F5', fontWeight: 600 }}>Empresa de mantenimiento industrial</p><h3 style={{ margin: '10px 0 10px', fontSize: '21px' }}>Gestión de personal</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Base de datos de trabajadores y acreditaciones que reemplaza las planillas sueltas de RR.HH.</p></div>
<div style={{ flex: '1 1 260px', background: '#101A30', color: '#E6ECF5', border: '1px solid #26324F', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', fontSize: '13px', color: '#3EE6F5', fontWeight: 600 }}>Empresa de mantenimiento industrial</p><h3 style={{ margin: '10px 0 10px', fontSize: '21px' }}>Portal de postulación</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Los postulantes suben datos, tallas, CV y cédula desde el celular y todo llega a RR.HH. ordenado.</p></div>
<div style={{ flex: '1 1 260px', background: '#101A30', color: '#E6ECF5', border: '1px solid #26324F', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', fontSize: '13px', color: '#3EE6F5', fontWeight: 600 }}>Pymes y comercio</p><h3 style={{ margin: '10px 0 10px', fontSize: '21px' }}>Catálogos digitales</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Catálogos en PDF y web para una papelería y una tienda de ropa que venden por WhatsApp e Instagram.</p></div>
</div>
</section>

<section data-reveal="" id="como" style={{ background: '#0B1120', borderTop: '1px solid #1A2440', borderBottom: '1px solid #1A2440' }}>
<div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Cómo trabajamos</p>
<h2 style={{ margin: '8px 0 40px', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>De tu problema a tu app en cinco pasos</h2>
<ol style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<li style={{ flex: '1 1 190px', borderTop: '2px solid #3EE6F5', paddingTop: '16px' }}><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>1. Diagnóstico gratis</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Una visita para ver cómo trabajas hoy y dónde pierdes tiempo.</p></li>
<li style={{ flex: '1 1 190px', borderTop: '2px solid #26324F', paddingTop: '16px' }}><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>2. Propuesta cerrada</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Alcance, plazo y precio fijo en 3 días hábiles.</p></li>
<li style={{ flex: '1 1 190px', borderTop: '2px solid #26324F', paddingTop: '16px' }}><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>3. Desarrollo</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Avances cada semana para que pruebes y pidas cambios.</p></li>
<li style={{ flex: '1 1 190px', borderTop: '2px solid #26324F', paddingTop: '16px' }}><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>4. Entrega</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Carga de datos, capacitación y manual de una página.</p></li>
<li style={{ flex: '1 1 190px', borderTop: '2px solid #26324F', paddingTop: '16px' }}><h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#E6ECF5' }}>5. Soporte mensual</h3><p style={{ margin: '0', lineHeight: 1.5, color: '#A9B6CB', fontSize: '15px' }}>Respaldos, arreglos y mejoras, con reporte de uso.</p></li>
</ol>
</div>
</section>

<section data-reveal="" id="precios" style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Precios de referencia</p>
<h2 style={{ margin: '8px 0 12px', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>Precio cerrado después del diagnóstico</h2>
<p style={{ margin: '0 0 36px', color: '#A9B6CB', fontSize: '16px' }}>Valores netos desde. 50 % al aprobar y 50 % contra entrega.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 250px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#A9B6CB', fontSize: '15px' }}>Landing para pyme</p><p style={{ margin: '8px 0 0', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 700, fontSize: '30px', color: '#E6ECF5' }}>$150.000</p><p style={{ margin: '6px 0 0', color: '#7F8DA6', fontSize: '14px' }}>Soporte desde $15.000/mes</p></div>
<div style={{ flex: '1 1 250px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#A9B6CB', fontSize: '15px' }}>Portal de postulación</p><p style={{ margin: '8px 0 0', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 700, fontSize: '30px', color: '#E6ECF5' }}>$250.000</p><p style={{ margin: '6px 0 0', color: '#7F8DA6', fontSize: '14px' }}>Soporte desde $30.000/mes</p></div>
<div style={{ flex: '1 1 250px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box', outline: '1.5px solid #3EE6F5' }}><p style={{ margin: '0', color: '#A9B6CB', fontSize: '15px' }}>Control de pañol</p><p style={{ margin: '8px 0 0', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 700, fontSize: '30px', color: '#E6ECF5' }}>$600.000</p><p style={{ margin: '6px 0 0', color: '#7F8DA6', fontSize: '14px' }}>Soporte desde $60.000/mes</p></div>
<div style={{ flex: '1 1 250px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#A9B6CB', fontSize: '15px' }}>OT y plan preventivo</p><p style={{ margin: '8px 0 0', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 700, fontSize: '30px', color: '#E6ECF5' }}>$900.000</p><p style={{ margin: '6px 0 0', color: '#7F8DA6', fontSize: '14px' }}>Soporte desde $80.000/mes</p></div>
</div>
</section>

<section data-reveal="" style={{ maxWidth: '1200px', margin: '-40px auto 0', padding: '0 24px 80px' }}>
<div style={{ border: '1px solid #26324F', borderRadius: '12px', padding: '28px', display: 'flex', flexWrap: 'wrap', gap: '16px 40px', alignItems: 'center' }}>
<p style={{ margin: '0', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 700, fontSize: '18px', color: '#E6ECF5' }}>Siempre incluido</p>
<span style={{ color: '#A9B6CB', fontSize: '15px' }}><span style={{ color: '#3EE6F5' }}>■</span> Dominio .cl y hosting el primer año en páginas web</span>
<span style={{ color: '#A9B6CB', fontSize: '15px' }}><span style={{ color: '#3EE6F5' }}>■</span> WhatsApp y Google Analytics configurados</span>
<span style={{ color: '#A9B6CB', fontSize: '15px' }}><span style={{ color: '#3EE6F5' }}>■</span> Capacitación y manual de una página</span>
<span style={{ color: '#A9B6CB', fontSize: '15px' }}><span style={{ color: '#3EE6F5' }}>■</span> Garantía de 30 días</span>
<span style={{ color: '#A9B6CB', fontSize: '15px' }}><span style={{ color: '#3EE6F5' }}>■</span> El código y los datos son tuyos</span>
</div>
</section>

<section data-reveal="" id="equipo" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Quiénes somos</p>
<h2 style={{ margin: '8px 0 12px', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>Terreno e ingeniería, una misma forma de resolver</h2>
<p style={{ margin: '0 0 36px', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.55, maxWidth: '720px' }}>Juntamos años de mantención en faenas mineras con ingeniería de procesos, costos y licitaciones, para entender tu operación antes de escribir una línea de código.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 600, fontSize: '13px' }}>Socio fundador · Mantenimiento y terreno</p><h3 style={{ margin: '8px 0 6px', fontSize: '21px', color: '#E6ECF5' }}>Jance Aguilera</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Técnico en Mantención Mecánica (INACAP), estudiante de Ingeniería en Mantenimiento Industrial y cursando Inteligencia Artificial para empresas en la Universidad de Chile (FEN). Desde 2019 en Tecmach ha mantenido equipos de planta en faenas como Sierra Gorda, Lomas Bayas y QB2. Hoy, en la oficina técnica, prepara ofertas técnicas y crea aplicaciones para la empresa.</p></div>
<div style={{ flex: '1 1 340px', background: '#0E1525', border: '1px solid #1F2A44', borderRadius: '12px', padding: '28px', boxSizing: 'border-box' }}><p style={{ margin: '0', color: '#3EE6F5', fontWeight: 600, fontSize: '13px' }}>Socio fundador · Procesos y gestión</p><h3 style={{ margin: '8px 0 6px', fontSize: '21px', color: '#E6ECF5' }}>Marcos Andrés</h3><p style={{ margin: '0', lineHeight: 1.55, color: '#A9B6CB', fontSize: '15px' }}>Ingeniero Civil Industrial (Universidad Arturo Prat, Iquique). En la Compañía de Servicios Industriales (CSI) optimizó procesos de logística y proyectos, encontró ahorros en materiales y costos y controló el consumo de combustible. Hoy, en Tecmach, gestiona licitaciones, automatiza procesos administrativos y operacionales y crea aplicaciones para mejorar el control de la empresa.</p></div>
</div>
</section>

<section data-reveal="" id="preguntas" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 80px' }}>
<p style={{ margin: '0', color: '#A5B4FC', fontWeight: 600, fontSize: '14px', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Preguntas frecuentes</p>
<h2 style={{ margin: '8px 0 24px', fontSize: 'clamp(30px, 5vw, 40px)', color: '#E6ECF5' }}>Lo que nos preguntan antes de partir</h2>
<div style={{ borderTop: '1px solid #1F2A44', maxWidth: '860px' }}>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿Los precios incluyen IVA?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>No. Son valores netos desde; a cada factura se le suma el IVA de 19 %.</p>
</details>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿Cuánto se demoran?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>Una landing sale en 5 días hábiles. Una app de mantenimiento toma de 2 a 6 semanas, según lo que incluya. El plazo exacto va en la propuesta.</p>
</details>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿Cobran por usuario?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>No. Cobramos un precio fijo por proyecto y una mensualidad opcional de soporte, uses la app con 5 o con 100 personas.</p>
</details>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿De quién son el código y los datos?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>Tuyos, una vez pagado el total. Los servicios como dominio, hosting o correo quedan a nombre de tu empresa.</p>
</details>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿Trabajan fuera de Iquique?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>Sí, en todo Chile. El diagnóstico y el seguimiento se hacen por videollamada, y vamos a terreno cuando el proyecto lo necesita.</p>
</details>
<details className="faq" style={{ borderBottom: '1px solid #1F2A44', padding: '20px 0' }}>
<summary style={{ cursor: 'pointer', fontFamily: 'var(--font-grotesk), sans-serif', fontWeight: 600, fontSize: '19px', color: '#E6ECF5' }}>¿Y si después necesito cambios?</summary>
<p style={{ margin: '12px 0 0', color: '#A9B6CB', fontSize: '16px', lineHeight: 1.6 }}>Tienes 30 días de garantía para corregir errores. Después, los cambios entran en el soporte mensual o se cotizan por hora.</p>
</details>
</div>
</section>

<section data-reveal="" id="contacto" style={{ background: '#0B1120', color: '#E6ECF5', borderTop: '1px solid #1A2440' }}>
<div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', display: 'flex', flexWrap: 'wrap', gap: '48px' }}>
<div style={{ flex: '1 1 380px', minWidth: '0' }}>
<h2 style={{ margin: '0', fontSize: 'clamp(30px, 5vw, 40px)', lineHeight: 1.1 }}>Cuéntanos qué te quita tiempo</h2>
<p style={{ margin: '20px 0 28px', fontSize: '18px', lineHeight: 1.55, color: '#A9B6CB' }}>Agendamos un diagnóstico gratis por videollamada o en tu empresa, estés donde estés en Chile. Sin compromiso.</p>
<div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '16px' }}>
<p style={{ margin: '0', color: '#A9B6CB', fontSize: '15px' }}>Escríbele a cualquiera de los dos: ambos ven todo tipo de proyectos.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
<a target="_blank" rel="noopener noreferrer" className="wa-card" href="https://wa.me/56966597765?text=Hola%20Jance%2C%20vengo%20de%20la%20web%20de%20MAJA%20y%20quiero%20cotizar" style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '12px', background: '#0E1525', border: '1px solid #26324F', borderRadius: '12px', padding: '14px 16px', color: '#E6ECF5', textDecoration: 'none', minHeight: '44px', boxSizing: 'border-box' }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3EE6F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" /></svg><span style={{ display: 'flex', flexDirection: 'column' }}><strong style={{ fontSize: '16px' }}>Jance Aguilera</strong><span style={{ fontSize: '14px', color: '#A9B6CB' }}>+56 9 6659 7765</span></span></a>
<a target="_blank" rel="noopener noreferrer" className="wa-card" href="https://wa.me/56972723071?text=Hola%20Marcos%2C%20vengo%20de%20la%20web%20de%20MAJA%20y%20quiero%20cotizar" style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '12px', background: '#0E1525', border: '1px solid #26324F', borderRadius: '12px', padding: '14px 16px', color: '#E6ECF5', textDecoration: 'none', minHeight: '44px', boxSizing: 'border-box' }}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3EE6F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" /></svg><span style={{ display: 'flex', flexDirection: 'column' }}><strong style={{ fontSize: '16px' }}>Marcos Andrés</strong><span style={{ fontSize: '14px', color: '#A9B6CB' }}>+56 9 7272 3071</span></span></a>
</div>
<a href="mailto:majaspaiqq@gmail.com?subject=Cotizaci%C3%B3n%20desde%20la%20web%20de%20MAJA" style={{ color: '#E6ECF5', textDecoration: 'none' }}>Correo: majaspaiqq@gmail.com</a>
</div>
</div>
<ContactForm />
</div>
</section>

<footer style={{ background: '#04070D', color: '#7F8DA6', borderTop: '1px solid #1A2440', fontSize: '14px' }}>
<div style={{ maxWidth: '1200px', margin: '0 auto', padding: '28px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px' }}>
<span style={{ display: 'flex', alignItems: 'center', gap: '14px' }}><img src="/maja-logo.svg" alt="MAJA" width={42} height={18} style={{ height: '18px' }} />MAJA · Chile</span>
<span>Iquique · De Arica a Punta Arenas</span>
</div>
</footer>
<WhatsAppFab />

</div>
    </main>
  );
}
