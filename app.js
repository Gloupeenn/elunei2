// Configurá estos dos valores luego de crear tu proyecto en Supabase.
const SUPABASE_URL = "https://rawywijmqiwnwylbgriu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jinR3OEbUEVg6zUaKV-Waw_Z_bBvNc9";
const configured = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PEGAR_") && !SUPABASE_ANON_KEY.includes("PEGAR_");
const db = configured && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const modal = document.getElementById("modal");
const openModal = () => modal.classList.add("open");
const closeModal = () => modal.classList.remove("open");
document.getElementById("loginBtn").addEventListener("click", openModal);
document.querySelectorAll("[data-login]").forEach(el => el.addEventListener("click", openModal));
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = document.getElementById("formMessage");
  const email = document.getElementById("email").value.trim();
  if (!db) { msg.textContent = "La maqueta está en modo demostración. Configurá Supabase en app.js para habilitar cuentas."; return; }
  msg.textContent = "Enviando enlace...";
  const { error } = await db.auth.signInWithOtp({ email, options: { emailRedirectTo: location.href.split("#")[0] } });
  msg.textContent = error ? "No se pudo enviar: " + error.message : "Listo. Revisá tu correo para entrar a Elunei.";
});

async function loadPublicContent() {
  if (!db) return;
  const [events, posts, news, staff] = await Promise.all([
    db.from("events").select("*").eq("status","published").order("starts_at"),
    db.from("forum_posts").select("*").eq("status","published").order("created_at",{ascending:false}).limit(12),
    db.from("news").select("*").eq("status","published").order("published_at",{ascending:false}).limit(6),
    db.from("staff").select("*").eq("visible",true).order("sort_order")
  ]);
  // La maqueta conserva el contenido de ejemplo si todavía no hay filas cargadas.
  if (!events.error && events.data?.length) renderEvents(events.data);
  if (!posts.error && posts.data?.length) renderPosts(posts.data);
  if (!news.error && news.data?.length) renderNews(news.data);
  if (!staff.error && staff.data?.length) renderStaff(staff.data);
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderEvents(rows){document.getElementById("eventsList").innerHTML=rows.map(x=>{const d=new Date(x.starts_at);return `<article class="event-card"><div class="event-date"><b>${d.getDate()}</b><span>${d.toLocaleString("es-AR",{month:"short"}).toUpperCase()}</span></div><div class="event-info"><span class="tag pink-tag">${escapeHTML(x.category||"EVENTO")}</span><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.description||"")}</p><small>${d.toLocaleString("es-AR",{hour:"2-digit",minute:"2-digit"})} HS · ${escapeHTML(x.location||"POR CONFIRMAR")}</small></div></article>`}).join("");}
function renderPosts(rows){document.getElementById("forumList").innerHTML=rows.map(x=>`<article class="thread"><div class="thread-votes">▲<b>${x.score||0}</b>▼</div><div><span class="thread-board">/${escapeHTML(x.board||"general")}/ · ${escapeHTML(x.author_name||"habitante")}</span><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.body||"")}</p><div class="thread-foot"><span>${x.reply_count||0} respuestas</span><span>PUBLICACIÓN</span></div></div></article>`).join("");}
function renderNews(rows){document.getElementById("newsList").innerHTML=rows.map((x,i)=>`<article class="news-card"><div class="news-art ${["art-one","art-two","art-three"][i%3]}"><span>✿</span></div><div class="news-copy"><span class="tag pink-tag">${escapeHTML(x.category||"ACTUALIDAD")}</span><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.summary||"")}</p><small>${x.published_at?new Date(x.published_at).toLocaleDateString("es-AR"):"ELUNEI"}</small></div></article>`).join("");}
function renderStaff(rows){document.getElementById("staffList").innerHTML=rows.map(x=>`<article class="staff-card"><div class="skin-frame"><img src="https://mc-heads.net/body/${encodeURIComponent(x.minecraft_name)}/left" alt="Skin de ${escapeHTML(x.minecraft_name)}"></div><div><span class="staff-role">${escapeHTML(x.role)}</span><h3>${escapeHTML(x.minecraft_name)}</h3><small>${escapeHTML(x.contribution||"")}</small></div></article>`).join("");}
loadPublicContent();

document.addEventListener("DOMContentLoaded", async () => {
  if (!db) return;
  const { data } = await db.auth.getSession();
  if (data.session) document.getElementById("loginBtn").textContent = "Mi cuenta";
});
