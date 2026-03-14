import { useState, useEffect, useRef, createContext, useContext } from "react";

/* ═══════════════════════════════════════════════════════════════
   WA ESTÚDIO — GESTÃO OPERACIONAL v6.3
   React + Tailwind · Evolução Estrutural
   ═══════════════════════════════════════════════════════════════ */

// ── AUTH CONTEXT ──
const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);

// ── LOGO (base64 compressed) ──
const LOGO="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCABxAMgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDxCiiitzAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiinIjSOqKCWY4AHc0AlcmtLKW9kKx4CqMu7cKo96tD7FC/lW1u17L3eTIX8FH9abdXYW1Swt42jUHEgbqze9P0+Zba+jbyWljjY4QYG5h3OePz6VjrLV7HY3CiuWGsur/RJ/mWTDqedv9m2gPTy/JXOcE4x1yQCQO+DjNVJkiyFurRrRm6SRAlDwD09MEHg9xXodj42aS0gFxF4ZkMO0J9p+0SSLtbcuXRCOG5HPFaWpDQdR8M2cx0i0d7zzIi2mXgxG0YIXYkm0vgPkqORgdeKnZ7B7WUt3f1/r8jx6e3e3cK2CCMqynIYeoNRVZVyYJbVlZ9pLRkfwkdfwI/lVatot9TnqRineOzCiiiqMwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACr2mfu3nuv8AnhEWX/ePA/nVGr9hFLPbXsMQyxRWxjJOD0FRU+E6MKm6qtvrb1S0/EohiHDZ5znNXQN0rHG797nlN+c47HrVf7M5ViOq9VIwRUm5WLk4IJB5BPY59/xpmR1un30sVuEkvpYyp4R9fS2x/wBs1UgV1r+ZqfgOB/Ma88q/dGAurfUThlGAd4XPThQQ3Oa5TREvFtW8hL1I88eTBawL/wCRfmNdVHDcXXg7UIpYLiZku4XCy2tpckghgflQgH65DenesJbmsdjyafdbanLgFXSU8FSMHPTB5H0NRXKLHcOE+4fmX6EZH86t6nCU1qePb5bB+EaNo8dONrZK/Qk49aqTh8qzLj5Qv5DFbLe5DfuNEVFFFWZBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFaOnqVTzY32SKchgOn+P0rOqe2uDA2cZX+Ie1Z1U3HQ6MLOMKicje1IRvHb3yLtLgrMvoeh/z7VgyfupnA4zzxV575WsXhJ6tvH5Cs2RtzZPPWoopqNmdGPlGdRTj1Wvqd/wCHr3wpb20fnaNaahcSzxrI93uYomCZGye4Az6citSHxP4fXTJLZvCOmpBcpE88MRKhmEbyYP8Au/IB/wBdDXm+n6fe6izx2iF2VCxUf3cjP8xS6nYajpNwsN9HJFIy7wG64J/xFU4Js5FJpFjxC9k+vytp0BgtsjZF5hfZ7AnnFOlRJtLvG43Ryoy/kc/pWOpw27uOfxqy9yVs/s6n7zbnPrTknZJGlGUYuUpdn+OhVooorQ5gooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACtLS9KTUY5WNwY2QgbQmeCOvWs2tLQ7jyNRCE/LKNh+vUfr/Os63MoNx3OrBKm68Y1VdPQrX9q1leSQFi+3BDYxkYyK05PDjJZNL9oJlWPeY9nfGSM5q1qFmLrUrKXGVyVk+g+Yf1FaguEMpjzmQDeR7E4/pXHOvLljy/M9qhltF1KiqLS9o/mczo8dxdXLpDOYAEJd1Gc8jj8as3GmzXerLayXry7It7SMvK+gxn6Vf0yzFgLgHjfKcH/AGB0/maTS28z7RevwbiQkeyDgf1/KnOvK7cXoTQy+lywjUXvNtvfZf0vvMrUtFNhbCdJjKu7a2UxjPQ9aya66K4XVdPkV12hy0ZGMY9D/KuSdGjdkcYZSQR7it8POUk4z3RwZlh6dNxqUfhkhKKKK6DzAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAClVijqynDKcj60lFAJ2OujnaaNZEB2yAMMD1rIhvt2vs235H/AHQ+nQfqKgFui6QLjzJRId2AHwBgjtj+tOnsbeB4GAmaJ32FtwBzgdiMg/n9a4o04xbXe6Peq4irUUJJWtZ79zWvZZBasihhJLiJMjueP5ZpZbiPT7ZSQ4RMIgA5P+etZJt0ae4EXnOYJVQK7bs5JBPH4VKunRTMyM9wx+0PEr5yFCjq1T7OKVmzV4irKTlCOr0Wvm/Lv+hct9Wiu5hEolDEEjdjn261m6zAUuVnCkCUc5H8Q6/0pkNlGywyZkOYGmKp95iGIwtRX0XlSR4aQq8YcLIcsuexrWnCManus48TWq1MP+9V9rMq0UUV1HkBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAEgnlERiEriM9UDHB/CkeaWQKHkdgv3dzE4+lMopWRXPK1rj1llRy6SOrnqwYgmgSyKhQSOEbqoY4P4UyiiyDml3HCR1KlXYFPukHp9KRnZ2LOxZj1JOSaSinYV3awUUUUCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9k=";

// ── USERS ──
const defaultUsers = [
  { id: 1, name: "Alexandre Chaves", email: "alexandre@wa.com", pw: "wa2024", role: "admin", ini: "AC", photoBase64: "" },
  { id: 2, name: "Suelen Camargo", email: "suelen@wa.com", pw: "wa2024", role: "gestora", ini: "SC", photoBase64: "" },
  { id: 3, name: "Carlos Eduardo", email: "carlos@wa.com", pw: "wa2024", role: "operador", ini: "CE", photoBase64: "" },
  { id: 4, name: "Natália Estanislau", email: "natalia@wa.com", pw: "wa2024", role: "operadora", ini: "NE", photoBase64: "" },
  { id: 5, name: "Wagner Mendes", email: "wagner@wa.com", pw: "wa2024", role: "apoio", ini: "WM", photoBase64: "" },
];
const ROLES = ["admin", "gestor", "gestora", "operador", "operadora", "apoio"];
const canDel = r => ["admin", "gestora", "gestor"].includes(r);
const canAdmin = r => ["admin", "gestora", "gestor"].includes(r);

// ── SERVICES CATALOG ──
const SERVICES_CATALOG = [
  { key: "gravacaoPodcast", label: "Gravação de Podcast", category: "recorrente", icon: "🎙️" },
  { key: "edicaoPrograma", label: "Edição do Programa", category: "recorrente", icon: "✂️" },
  { key: "edicaoCortes", label: "Edição de Cortes", category: "recorrente", icon: "🎞️" },
  { key: "postagemCortes", label: "Postagem de Cortes nas Redes", category: "recorrente", icon: "📱" },
  { key: "gravacaoCriativoTrafego", label: "Gravação Criativo de Tráfego", category: "recorrente", icon: "📹" },
  { key: "gravacaoConteudoRedes", label: "Gravação Conteúdo p/ Redes Sociais", category: "recorrente", icon: "📲", hasFrequency: true },
  { key: "edicaoVideos", label: "Edição de Vídeos", category: "recorrente", icon: "🎥" },
  { key: "trafegoPago", label: "Tráfego Pago", category: "pontual", icon: "📊", note: "Sob demanda" },
  { key: "conteudoEstaticoCarrossel", label: "Conteúdo Estático e Carrossel", category: "pontual", icon: "🎨" },
  { key: "criacaoVinheta", label: "Criação de Vinheta", category: "pontual", icon: "🎵" },
  { key: "identidadeVisual", label: "Identidade Visual", category: "pontual", icon: "🎯" },
  { key: "thumbnail", label: "Thumbnail", category: "pontual", icon: "🖼️" },
  { key: "qrCode", label: "QR Code", category: "pontual", icon: "📎" },
  { key: "gc", label: "GC (Gerador de Caracteres)", category: "pontual", icon: "📝" },
];

const FREQUENCY_OPTIONS = [
  { value: "1x_semana", label: "1x por semana", needsDays: true, needsStart: false },
  { value: "2x_semana", label: "2x por semana", needsDays: true, needsStart: false },
  { value: "3x_semana", label: "3x por semana", needsDays: true, needsStart: false },
  { value: "diario_seg_sex", label: "Diário (Seg-Sex)", needsDays: false, needsStart: false },
  { value: "diario_seg_sab", label: "Diário (Seg-Sáb)", needsDays: false, needsStart: false },
  { value: "quinzenal", label: "Quinzenal", needsDays: false, needsStart: true },
  { value: "mensal", label: "Mensal", needsDays: false, needsStart: true },
  { value: "por_episodio", label: "Por episódio", needsDays: false, needsStart: true },
];
const DAYS_OF_WEEK = [{ value: "dom", label: "Dom" },{ value: "seg", label: "Seg" },{ value: "ter", label: "Ter" },{ value: "qua", label: "Qua" },{ value: "qui", label: "Qui" },{ value: "sex", label: "Sex" },{ value: "sab", label: "Sáb" }];

const emptyServices = () => Object.fromEntries(SERVICES_CATALOG.map(s => [s.key, { active: false, frequency: { type: "", days: [], startDate: "", responsible: "" } }]));

// ── DYNAMIC PIPELINE ──
const buildPipeline = (svc) => {
  const st = [];
  if (svc?.gravacaoPodcast?.active) { st.push({ key: "agendado", label: "Agendado", icon: "📅" }); st.push({ key: "gravado", label: "Gravado", icon: "🎬" }); st.push({ key: "brutoDisponivel", label: "Bruto Disponível", icon: "💾" }); }
  if (svc?.edicaoPrograma?.active) { st.push({ key: "emEdicao", label: "Em Edição", icon: "✂️" }); st.push({ key: "editadoPronto", label: "Editado Pronto", icon: "✅" }); }
  if (svc?.edicaoCortes?.active) { st.push({ key: "cortesProducao", label: "Cortes em Produção", icon: "🎞️" }); st.push({ key: "cortesProntos", label: "Cortes Prontos", icon: "🎯" }); }
  if (svc?.postagemCortes?.active) st.push({ key: "postagemCortes", label: "Postagem dos Cortes", icon: "📱" });
  if (svc?.thumbnail?.active) st.push({ key: "thumbnail", label: "Thumbnail", icon: "🖼️" });
  if (svc?.edicaoVideos?.active) st.push({ key: "edicaoVideo", label: "Edição de Vídeo", icon: "🎥" });
  st.push({ key: "entregue", label: "Entregue", icon: "📦" });
  st.push({ key: "publicado", label: "Publicado", icon: "🌐" });
  return st;
};


// ── TASK GENERATION ──
const generateWeekTasks = (clients, existingTasks) => {
  const today = new Date(); const sunday = new Date(today); sunday.setDate(today.getDate() - today.getDay()); sunday.setHours(0,0,0,0);
  const saturday = new Date(sunday); saturday.setDate(sunday.getDate() + 6);
  const newTasks = []; const dayMap = { dom:0, seg:1, ter:2, qua:3, qui:4, sex:5, sab:6 };
  clients.forEach(client => {
    if (client.status !== "Ativo") return;
    Object.entries(client.services || {}).forEach(([key, svc]) => {
      if (!svc?.active || !svc?.frequency?.type) return;
      const freq = svc.frequency; const dates = [];
      if (["1x_semana","2x_semana","3x_semana"].includes(freq.type)) {
        (freq.days||[]).forEach(day => { const dn = dayMap[day]; if(dn===undefined)return; const d = new Date(sunday); d.setDate(sunday.getDate()+dn); dates.push(d); });
      } else if (freq.type === "diario_seg_sex") {
        for(let d=1;d<=5;d++){const dt=new Date(sunday);dt.setDate(sunday.getDate()+d);dates.push(dt);}
      } else if (freq.type === "diario_seg_sab") {
        for(let d=1;d<=6;d++){const dt=new Date(sunday);dt.setDate(sunday.getDate()+d);dates.push(dt);}
      } else if (freq.type === "quinzenal" && freq.startDate) {
        const start = new Date(freq.startDate+"T12:00:00"); const diffD = Math.floor((sunday-start)/86400000); const ws = Math.floor(diffD/7);
        if(ws%2===0){const dow=start.getDay();const dt=new Date(sunday);dt.setDate(sunday.getDate()+dow);dates.push(dt);}
      } else if (freq.type === "mensal" && freq.startDate) {
        const sd = parseInt(freq.startDate.split("-")[2]); const dt = new Date(today.getFullYear(),today.getMonth(),sd);
        if(dt>=sunday&&dt<=saturday)dates.push(dt);
      }
      dates.forEach(date => {
        const ds = date.toISOString().split("T")[0]; const tid = `task_${client.id}_${key}_${ds}`;
        if(!existingTasks.find(t=>t.id===tid)){
          const cat = SERVICES_CATALOG.find(s=>s.key===key);
          newTasks.push({id:tid,clientId:client.id,serviceKey:key,serviceLabel:cat?.label||key,serviceIcon:cat?.icon||"📋",date:ds,responsible:freq.responsible||"",status:"pendente",completedAt:"",completedBy:""});
        }
      });
    });
  });
  return newTasks;
};

// ── IMAGE RESIZE ──
const resizeImage = (file, maxW, maxH, quality = 0.75) => new Promise((resolve) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let w = img.width, h = img.height;
      if (w > maxW) { h = h * maxW / w; w = maxW; }
      if (h > maxH) { w = w * maxH / h; h = maxH; }
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
});


// ── CONSTANTS ──
const STAGES = ["Agendado", "Gravado", "Bruto disponível", "Em edição", "Editado pronto", "Cortes em produção", "Cortes prontos", "Entregue", "Publicado"];
const S_ICO = ["📅", "🎬", "💾", "✂️", "✅", "🎞️", "🎯", "📦", "🌐"];
const P_REASONS = ["Aguardando cliente", "Aguardando Suelen", "Aguardando Carlos", "Aguardando Natália", "Aguardando Alexandre", "Aguardando Wagner", "Aguardando material", "Aguardando aprovação"];
const CL_TYPES = ["Podcast", "Marketing", "Podcast + Marketing", "Institucional", "Outro"];
const ST_OPTS = ["Ativo", "Inativo", "Em Negociação", "Pausado"];
const PKG_VALIDITY = ["Mensal", "Trimestral", "Semestral", "Anual", "Avulso"];

// ── UTILS ──
const fD = d => { if (!d) return "—"; const [y, m, dd] = d.split("-"); return `${dd}/${m}/${y}`; };
const fDW = d => { if (!d) return "—"; const dt = new Date(d + "T12:00:00"); const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]; const [y, m, dd] = d.split("-"); return `${dd}/${m}/${y} ${dias[dt.getDay()]}`; };
const fDT = (d, t) => t ? `${fD(d)} ${t}` : fD(d);
const td = () => new Date().toISOString().split("T")[0];
const oD = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().split("T")[0]; };
const gDL = dl => { if (!dl) return "normal"; const t = new Date(); t.setHours(0, 0, 0, 0); const diff = Math.ceil((new Date(dl + "T00:00:00") - t) / 864e5); return diff < 0 ? "atrasado" : diff === 0 ? "vencendo" : diff <= 2 ? "risco" : "normal"; };
const tCase = s => { if (!s) return ""; return s.toLowerCase().replace(/(?:^|\s)\S/g, a => a.toUpperCase()); };
const waLink = p => `https://wa.me/55${(p || "").replace(/\D/g, "")}`;
const fmtPh = p => { const d = (p || "").replace(/\D/g, ""); if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; return d; };

// ── SVG ICONS (Lucide-style) ──
const icons = {
  dashboard: "M4 13h6a1 1 0 001-1V4a1 1 0 00-1-1H4a1 1 0 00-1 1v8a1 1 0 001 1zm0 8h6a1 1 0 001-1v-4a1 1 0 00-1-1H4a1 1 0 00-1 1v4a1 1 0 001 1zm10 0h6a1 1 0 001-1v-8a1 1 0 00-1-1h-6a1 1 0 00-1 1v8a1 1 0 001 1zm0-18v4a1 1 0 001 1h6a1 1 0 001-1V4a1 1 0 00-1-1h-6a1 1 0 00-1 1z",
  users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  cal: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  film: "M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z",
  check: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  link: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
  box: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  alert: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  chart: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  gear: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  logout: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
  x: "M6 18L18 6M6 6l12 12",
  plus: "M12 4v16m8-8H4",
  edit: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  ext: "M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14",
  sync: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  globe: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
  chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  visit: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  chevR: "M9 5l7 7-7 7",
  chevL: "M15 19l-7-7 7-7",
  send: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
  trash: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
  menu: "M4 6h16M4 12h16M4 18h16",
  undo: "M3 10h10a5 5 0 010 10H9m-6-10l4-4m-4 4l4 4",
};

const Ico = ({ name, size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
    <path d={icons[name] || icons.dashboard} />
  </svg>
);

// ── BASE COMPONENTS ──
const Modal = ({ title, onClose, children, wide }) => {
  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/40 backdrop-blur-sm p-4 sm:p-8" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full shadow-2xl flex flex-col my-auto" style={{ maxWidth: wide ? 920 : 640, maxHeight: "90vh" }} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition"><Ico name="x" size={18} /></button>
        </div>
        <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
};

const Btn = ({ children, variant = "primary", small, onClick, disabled, className = "", ...r }) => {
  const base = "inline-flex items-center justify-center gap-1.5 font-semibold rounded-lg transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer select-none";
  const sz = small ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm";
  const v = {
    primary: "bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-200",
    secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 shadow-sm",
    ghost: "text-gray-500 hover:bg-gray-100",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };
  return <button className={`${base} ${sz} ${v[variant] || v.primary} ${className}`} onClick={onClick} disabled={disabled} {...r}>{children}</button>;
};

const Inp = ({ label, value, onChange, type = "text", placeholder, textarea, options, className = "", ...r }) => (
  <div className={`mb-3 ${className}`}>
    {label && <label className="block text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</label>}
    {options ? (
      <select value={value || ""} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition" {...r}>
        <option value="">Selecione...</option>
        {options.map(o => { const lb = typeof o === "object" ? o.label : o; const vl = typeof o === "object" ? o.value : o; return <option key={vl} value={vl}>{lb}</option>; })}
      </select>
    ) : textarea ? (
      <textarea value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition resize-y" {...r} />
    ) : (
      <input type={type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition" {...r} />
    )}
  </div>
);

const Chk = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2 cursor-pointer text-sm py-1">
    <input type="checkbox" checked={checked || false} onChange={e => onChange(e.target.checked)} className="accent-red-600 w-4 h-4" />{label}
  </label>
);

const Badge = ({ color = "gray", children }) => {
  const c = { green: "bg-emerald-50 text-emerald-700 ring-emerald-200", red: "bg-red-50 text-red-700 ring-red-200", blue: "bg-blue-50 text-blue-700 ring-blue-200", amber: "bg-amber-50 text-amber-700 ring-amber-200", orange: "bg-orange-50 text-orange-700 ring-orange-200", gray: "bg-gray-50 text-gray-600 ring-gray-200", purple: "bg-purple-50 text-purple-700 ring-purple-200" };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ring-1 ring-inset ${c[color] || c.gray}`}>{children}</span>;
};

const statusBadge = s => {
  if (s === "feito") return <Badge color="green">Feito</Badge>;
  if (s === "em andamento") return <Badge color="blue">Em Andamento</Badge>;
  if (s === "atrasado") return <Badge color="red">Atrasado</Badge>;
  return <Badge color="gray">Pendente</Badge>;
};

const priBadge = p => {
  if (p === "urgente") return <Badge color="red">Urgente</Badge>;
  if (p === "alta") return <Badge color="orange">Alta</Badge>;
  if (p === "media") return <Badge color="amber">Média</Badge>;
  return <Badge color="blue">Baixa</Badge>;
};

const dlBadge = dl => {
  const s = gDL(dl);
  if (s === "atrasado") return <Badge color="red">Atrasado</Badge>;
  if (s === "vencendo") return <Badge color="amber">Vence Hoje</Badge>;
  if (s === "risco") return <Badge color="orange">Em Risco</Badge>;
  return <Badge color="green">No Prazo</Badge>;
};

const Avatar = ({ user, size = "sm" }) => {
  const sz = size === "lg" ? "w-14 h-14 text-xl" : size === "md" ? "w-9 h-9 text-sm" : "w-7 h-7 text-[11px]";
  if (user?.photoBase64) return <img src={user.photoBase64} className={`${sz} rounded-full object-cover shrink-0`} alt="" />;
  return <div className={`${sz} rounded-full bg-red-600 text-white flex items-center justify-center font-bold shrink-0`}>{user?.ini || "?"}</div>;
};


const ClientLogo = ({ client, size = "sm" }) => {
  const sz = size === "lg" ? "w-10 h-10 text-sm" : size === "md" ? "w-8 h-8 text-xs" : "w-6 h-6 text-[9px]";
  if (client?.logoBase64) return <img src={client.logoBase64} alt="" className={`${sz} rounded-full object-cover shrink-0 border border-gray-200`} />;
  const ini = (client?.name || "?").substring(0, 2).toUpperCase();
  return <div className={`${sz} rounded-full bg-gray-100 border border-gray-200 text-gray-400 flex items-center justify-center font-bold shrink-0`}>{ini}</div>;
};

const ServicesPicker = ({ services = {}, onChange, allUsers = [], readOnly = false }) => {
  const rec = SERVICES_CATALOG.filter(s => s.category === "recorrente");
  const pon = SERVICES_CATALOG.filter(s => s.category === "pontual");
  const getSvc = key => services[key] || { active: false, frequency: { type: "", days: [], startDate: "", responsible: "" } };
  const getFreq = key => { const f = getSvc(key).frequency; return typeof f === "object" && f !== null && !Array.isArray(f) && f.type !== undefined ? f : { type: f || "", days: [], startDate: "", responsible: "" }; };
  const tog = key => { if(readOnly) return; const cur = getSvc(key); onChange({ ...services, [key]: { ...cur, active: !cur.active } }); };
  const setFreq = (key, fld, val) => { if(readOnly) return; const cur = getSvc(key); const cf = getFreq(key); onChange({ ...services, [key]: { ...cur, frequency: { ...cf, [fld]: val } } }); };
  const toggleDay = (key, day) => { if(readOnly) return; const cf = getFreq(key); const ds = cf.days || []; onChange({ ...services, [key]: { ...getSvc(key), frequency: { ...cf, days: ds.includes(day) ? ds.filter(d=>d!==day) : [...ds, day] } } }); };

  const renderFreqConfig = (sKey) => {
    const freq = getFreq(sKey);
    const opt = FREQUENCY_OPTIONS.find(o => o.value === freq.type);
    return (
      <div className="ml-8 mt-1 mb-2 p-3 bg-white rounded-lg border border-gray-200 space-y-2">
        <select value={freq.type} onChange={e => setFreq(sKey, "type", e.target.value)} disabled={readOnly} className="w-full px-2 py-1.5 border border-gray-200 rounded text-xs focus:border-red-500 outline-none">
          <option value="">Selecione frequência...</option>
          {FREQUENCY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        {opt?.needsDays && (
          <div><div className="text-[10px] text-gray-400 mb-1">Dias da semana:</div>
            <div className="flex gap-1">{DAYS_OF_WEEK.map(d => <button key={d.value} type="button" onClick={() => toggleDay(sKey, d.value)} disabled={readOnly} className={`w-9 h-9 rounded-full text-xs font-bold transition ${(freq.days||[]).includes(d.value) ? "bg-red-500 text-white" : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}>{d.label}</button>)}</div>
          </div>
        )}
        {opt?.needsStart && (
          <div><div className="text-[10px] text-gray-400 mb-1">Data de início:</div>
            <input type="date" value={freq.startDate||""} onChange={e => setFreq(sKey, "startDate", e.target.value)} disabled={readOnly} className="px-2 py-1 border border-gray-200 rounded text-xs" />
          </div>
        )}
        <div><div className="text-[10px] text-gray-400 mb-1">Responsável:</div>
          <select value={freq.responsible||""} onChange={e => setFreq(sKey, "responsible", e.target.value)} disabled={readOnly} className="w-full px-2 py-1 border border-gray-200 rounded text-xs">
            <option value="">Selecione...</option>{allUsers.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
          </select>
        </div>
      </div>
    );
  };

  const renderItem = s => (
    <div key={s.key}>
      <label className="flex items-center gap-2 cursor-pointer py-1 px-2 rounded-lg hover:bg-white transition text-sm">
        <input type="checkbox" checked={getSvc(s.key).active} onChange={() => tog(s.key)} disabled={readOnly} className="accent-red-600 w-4 h-4" />
        <span>{s.icon} {s.label}</span>{s.note && <span className="text-[10px] text-gray-400 ml-1">({s.note})</span>}
      </label>
      {getSvc(s.key).active && renderFreqConfig(s.key)}
    </div>
  );
  return (
    <div className="bg-gray-50 rounded-xl p-4 space-y-3">
      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Serviços Recorrentes</div>
      <div className="space-y-0.5">{rec.map(renderItem)}</div>
      <div className="border-t border-gray-200 pt-3">
        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Serviços Pontuais / Sob Demanda</div>
        <div className="space-y-0.5">{pon.map(renderItem)}</div>
      </div>
    </div>
  );
};

const Empty = ({ msg }) => <div className="text-center py-12 text-gray-400 text-sm">📭 {msg}</div>;

const Card = ({ children, className = "", onClick }) => (
  <div className={`bg-white rounded-xl border border-gray-100 shadow-sm ${onClick ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : ""} transition-all duration-200 ${className}`} onClick={onClick}>{children}</div>
);

const PageH = ({ title, sub, children }) => (
  <div className="flex items-start justify-between mb-6">
    <div>
      <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
      {sub && <p className="text-sm text-gray-400 mt-0.5">{sub}</p>}
    </div>
    {children && <div className="flex gap-2 items-center flex-wrap">{children}</div>}
  </div>
);

const WaBtn = ({ phone, name }) => {
  if (!phone) return null;
  return <a href={waLink(phone)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-green-500 text-white hover:bg-green-600 transition no-underline">{fmtPh(phone)}</a>;
};

// ── SAMPLE DATA ──
const mkSample = () => {
  const d = oD;
  const clients = [
    { id: 1, name: "E Ai Podcast", project: "E Ai", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "YouTube", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Diário 11:30am", notes: "Programa diário", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 2, name: "Hora Bolas", project: "Hora Bolas", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "YouTube", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Seg e Qui", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 3, name: "Clube Dos Amigos", project: "Clube Dos Amigos", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "YouTube", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Noturno 21h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 4, name: "Delivery", project: "Delivery", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qua", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 5, name: "Petcast", project: "Petcast", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qua e Sex 14h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 6, name: "Terravis", project: "Terravis", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Sex 16h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 7, name: "Café&tbt", project: "Café&tbt - Mar", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qui 13:30", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 8, name: "Vzm", project: "VZM", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qua 15:30", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 9, name: "Camilo", project: "Camilo", leader: "Camilo", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Seg 15h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 10, name: "Keiji Sakai", project: "Keiji Sakai", leader: "Keiji Sakai", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 11, name: "Criativo - Jessica", project: "Criativo", leader: "Jessica", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: "Também tem Live", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 12, name: "Leandro", project: "Leandro", leader: "Leandro", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qui 19h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 13, name: "Athos", project: "Athos", leader: "Athos", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qui 13h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 14, name: "Jorge", project: "Jorge", leader: "Jorge", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Sex 14h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 15, name: "Dra. Tatiana", project: "Dra. Tatiana", leader: "Dra. Tatiana", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 16, name: "Eric E Vinicius", project: "Eric/Vinicius", leader: "Eric", leaderPhone: "", leaderEmail: "", intermediate: "Vinicius", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 17, name: "Ecf", project: "ECF", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Ter 14h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 18, name: "Julia", project: "Julia", leader: "Julia", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Sáb 9h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 19, name: "Viviane", project: "Viviane", leader: "Viviane", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Sáb", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 20, name: "Vini E Ana Paulo", project: "Vini/Ana Paulo", leader: "Vini", leaderPhone: "", leaderEmail: "", intermediate: "Ana Paulo", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Ter 14h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
    { id: 21, name: "Alexandre", project: "Alexandre", leader: "Alexandre", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "Qua 14h", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" },
  ];

  const mkP = () => STAGES.map((_, i) => ({ stage: i, status: "pendente", responsible: "", link: "", note: "", pendingReason: "", updatedAt: "" }));
  const epId = (() => { let n = 1; return () => n++; })();
  const episodes = [];
  const marchDays = (dow) => { const r = []; for (let i = 1; i <= 31; i++) { const dt = new Date(2026, 2, i); if (dt.getMonth() === 2 && dt.getDay() === dow) r.push(`2026-03-${String(i).padStart(2, "0")}`); } return r; };
  const seg = marchDays(1), ter = marchDays(2), qua = marchDays(3), qui = marchDays(4), sex = marchDays(5), sab = marchDays(6);

  [...seg, ...ter, ...qua, ...qui, ...sex].sort().forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 1, title: `E Ai`, recordDate: dt, recordTime: "11:30", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? -1 : 3), cortesDeadline: oD(past ? 1 : 5), driveLink: "", notes: "", calEvtId: "eai_" + id, pipeline: mkP() }); });
  seg.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 9, title: `Camilo`, recordDate: dt, recordTime: "15:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? -1 : 3), cortesDeadline: oD(past ? 1 : 5), driveLink: "", notes: "", calEvtId: "cam_" + id, pipeline: mkP() }); });
  [...seg, ...qui].sort().forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 2, title: `Hora Bolas`, recordDate: dt, recordTime: "17:30", duration: "1h30", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: false, editDeadline: oD(past ? 0 : 3), cortesDeadline: "", driveLink: "", notes: "", calEvtId: "hb_" + id, pipeline: mkP() }); });
  [...seg, ...qua].sort().forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 3, title: `Clube Dos Amigos`, recordDate: dt, recordTime: "21:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? 0 : 3), cortesDeadline: oD(past ? 2 : 5), driveLink: "", notes: "", calEvtId: "cda_" + id, pipeline: mkP() }); });
  qua.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 4, title: `Delivery`, recordDate: dt, recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? -2 : 3), cortesDeadline: oD(past ? 0 : 5), driveLink: "", notes: "", calEvtId: "del_" + id, pipeline: mkP() }); });
  [...qua, ...sex].sort().forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 5, title: `Petcast`, recordDate: dt, recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? -1 : 3), cortesDeadline: oD(past ? 1 : 5), driveLink: "", notes: "", calEvtId: "pet_" + id, pipeline: mkP() }); });
  sex.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 6, title: `Terravis`, recordDate: dt, recordTime: "16:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? 0 : 3), cortesDeadline: oD(past ? 2 : 5), driveLink: "", notes: "", calEvtId: "ter_" + id, pipeline: mkP() }); });
  qui.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 7, title: `Café&tbt`, recordDate: dt, recordTime: "13:30", duration: "1h30", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? -1 : 3), cortesDeadline: oD(past ? 1 : 5), driveLink: "", notes: "", calEvtId: "cafe_" + id, pipeline: mkP() }); });
  qua.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 8, title: `VZM`, recordDate: dt, recordTime: "15:30", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? 0 : 3), cortesDeadline: oD(past ? 2 : 5), driveLink: "", notes: "", calEvtId: "vzm_" + id, pipeline: mkP() }); });
  qui.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 12, title: `Leandro`, recordDate: dt, recordTime: "19:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(past ? 0 : 3), cortesDeadline: oD(past ? 2 : 5), driveLink: "", notes: "", calEvtId: "lea_" + id, pipeline: mkP() }); });
  qui.forEach(dt => { const id = epId(); const past = dt < td(); episodes.push({ id, clientId: 13, title: `Athos`, recordDate: dt, recordTime: "13:00", duration: "1h", responsible: "Carlos Eduardo", status: past ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: false, editDeadline: oD(past ? 0 : 3), cortesDeadline: "", driveLink: "", notes: "", calEvtId: "ath_" + id, pipeline: mkP() }); });
  sex.slice(0, 2).forEach(dt => { const id = epId(); episodes.push({ id, clientId: 14, title: `Jorge`, recordDate: dt, recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: "Em Produção", includesEdited: true, includesCortes: true, editDeadline: d(-2), cortesDeadline: d(0), driveLink: "", notes: "", calEvtId: "jor_" + id, pipeline: mkP() }); });
  episodes.push({ id: epId(), clientId: 10, title: "Keiji Sakai", recordDate: "2026-03-03", recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: "Em Produção", includesEdited: true, includesCortes: true, editDeadline: d(-4), cortesDeadline: d(-2), driveLink: "", notes: "", calEvtId: "keiji", pipeline: mkP() });
  episodes.push({ id: epId(), clientId: 15, title: "Dra. Tatiana", recordDate: "2026-03-10", recordTime: "19:00", duration: "1h", responsible: "Carlos Eduardo", status: "Agendado", includesEdited: true, includesCortes: true, editDeadline: d(3), cortesDeadline: d(5), driveLink: "", notes: "", calEvtId: "tatiana", pipeline: mkP() });
  sab.slice(0, 2).forEach(dt => { const id = epId(); episodes.push({ id, clientId: 18, title: `Julia`, recordDate: dt, recordTime: "09:00", duration: "1h", responsible: "Carlos Eduardo", status: dt < td() ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(dt < td() ? -1 : 3), cortesDeadline: oD(dt < td() ? 1 : 5), driveLink: "", notes: "", calEvtId: "jul_" + id, pipeline: mkP() }); });
  ter.slice(1, 3).forEach(dt => { const id = epId(); episodes.push({ id, clientId: 17, title: `ECF`, recordDate: dt, recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: dt < td() ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(dt < td() ? -1 : 3), cortesDeadline: oD(dt < td() ? 1 : 5), driveLink: "", notes: "", calEvtId: "ecf_" + id, pipeline: mkP() }); });
  ter.slice(0, 2).forEach(dt => { const id = epId(); episodes.push({ id, clientId: 20, title: `Vini/Ana Paulo`, recordDate: dt, recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: dt < td() ? "Em Produção" : "Agendado", includesEdited: true, includesCortes: true, editDeadline: oD(dt < td() ? 0 : 3), cortesDeadline: oD(dt < td() ? 2 : 5), driveLink: "", notes: "", calEvtId: "vap_" + id, pipeline: mkP() }); });
  episodes.push({ id: epId(), clientId: 21, title: "Alexandre", recordDate: "2026-03-04", recordTime: "14:00", duration: "1h", responsible: "Carlos Eduardo", status: "Em Produção", includesEdited: true, includesCortes: false, editDeadline: d(-3), cortesDeadline: "", driveLink: "", notes: "", calEvtId: "alex", pipeline: mkP() });

  const pendencies = [];

  const packages = [];
  const visits = [{ id: 1, name: "Visita Lead", project: "Visita Lead", phone: "", email: "", date: "2026-03-12", time: "14:00", notes: "VISITA LEAD do calendário", status: "agendada", assignedTo: "Alexandre Chaves" }];
  const calSync = { connected: true, lastSync: new Date().toISOString(), calId: "alexandrechaves.wa@gmail.com", log: [{ ts: new Date().toISOString(), act: "sync", ok: true, msg: `${episodes.length} episódios importados` }] };
  return { clients, episodes, packages, pendencies, visits, calSync };
};

// ── LOGIN ──
const Login = () => {
  const { login, allUsers } = useAuth();
  const [em, sE] = useState("");
  const [pw, sP] = useState("");
  const [err, sR] = useState("");
  const [ld, sL] = useState(false);
  const sub = e => { e?.preventDefault(); sL(true); sR(""); setTimeout(() => { const u = allUsers.find(u => u.email === em && u.pw === pw); if (u) login(u); else { sR("Credenciais inválidas"); sL(false); } }, 400); };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="bg-white rounded-2xl p-10 w-[380px] max-w-[92vw] shadow-2xl text-center">
        <img src={LOGO} alt="WA Estúdio" className="w-36 h-auto mx-auto mb-3 rounded-lg" />
        <p className="text-xs text-gray-400 mb-7">Sistema de Gestão Operacional</p>
        {err && <div className="bg-red-50 text-red-600 px-3 py-2 rounded-lg mb-4 text-sm border border-red-100">{err}</div>}
        <form onSubmit={sub}>
          <Inp label="Email" type="email" value={em} onChange={sE} placeholder="seu@wa.com" />
          <Inp label="Senha" type="password" value={pw} onChange={sP} placeholder="••••••••" />
          <Btn onClick={sub} disabled={ld} className="w-full py-3 mt-1 text-base">{ld ? "Entrando..." : "Entrar"}</Btn>
        </form>
        <p className="text-[10px] text-gray-300 mt-8">WA Estúdio © 2024 — v6.3</p>
      </div>
    </div>
  );
};

// ── SIDEBAR ──
const NAV = [
  { id: "dashboard", l: "Dashboard", ic: "dashboard" },
  { id: "clients", l: "Clientes", ic: "users" },
  { id: "calendar", l: "Agenda", ic: "cal" },
  { id: "episodes", l: "Projetos", ic: "film" },
  { id: "deliveries", l: "Entregas", ic: "check" },
  { id: "links", l: "Links", ic: "link" },
  { id: "packages", l: "Pacotes", ic: "box" },
  { id: "pendencies", l: "Pendências", ic: "alert" },
  { id: "visits", l: "Visitas", ic: "visit" },
  { id: "reports", l: "Relatórios", ic: "chart" },
  { id: "aichat", l: "Chat IA", ic: "chat" },
  { id: "gcal", l: "Google Cal", ic: "globe" },
  { id: "settings", l: "Config", ic: "gear" },
];

const Sidebar = ({ pg, sP, collapsed, toggle }) => {
  const { user, logout } = useAuth();
  return (
    <aside className={`fixed top-0 left-0 h-screen bg-gray-950 text-white flex flex-col z-50 transition-all duration-300 ${collapsed ? "w-[64px]" : "w-[220px]"}`}>
      <div className={`flex items-center gap-3 px-4 py-4 border-b border-white/10 ${collapsed ? "justify-center" : ""}`}>
        <img src={LOGO} alt="WA" className="w-8 h-8 rounded-md shrink-0" />
        {!collapsed && <div><div className="text-sm font-bold text-red-500">WA Estúdio</div><div className="text-[10px] text-gray-500">Gestão</div></div>}
        <button onClick={toggle} className={`text-gray-500 hover:text-white transition ${collapsed ? "" : "ml-auto"}`}><Ico name={collapsed ? "chevR" : "chevL"} size={16} /></button>
      </div>
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV.map(n => {
          const a = pg === n.id;
          return (
            <button key={n.id} onClick={() => sP(n.id)} className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-all duration-150 ${a ? "bg-red-600/20 text-red-400 font-semibold border-r-2 border-red-500" : "text-gray-400 hover:bg-white/5 hover:text-white"} ${collapsed ? "justify-center px-0" : ""}`} title={collapsed ? n.l : undefined}>
              <Ico name={n.ic} size={18} />
              {!collapsed && <span>{n.l}</span>}
              {!collapsed && n.id === "aichat" && <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500" />}
            </button>
          );
        })}
      </nav>
      <div className={`p-3 border-t border-white/10 ${collapsed ? "flex justify-center" : ""}`}>
        {!collapsed && (
          <div className="flex items-center gap-2.5 mb-2">
            <Avatar user={user} />
            <div><div className="text-xs font-semibold">{user.name.split(" ")[0]}</div><div className="text-[10px] text-gray-500 capitalize">{user.role}</div></div>
          </div>
        )}
        <button onClick={logout} className={`flex items-center gap-2 text-red-400 hover:text-red-300 text-xs transition w-full ${collapsed ? "justify-center" : ""}`}><Ico name="logout" size={14} />{!collapsed && "Sair"}</button>
      </div>
    </aside>
  );
};

// ── DASHBOARD ──
const Dashboard = ({ data: D, openEp, tasks = [], setTasks }) => {
  const { user } = useAuth();
  const [taskFl, sTF] = useState("today");
  const eps = D.episodes, cls = D.clients, pds = D.pendencies, tdy = td(), wE = oD(7);
  const st = {
    done: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "feito").length, 0),
    pend: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "pendente").length, 0),
    prog: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "em andamento").length, 0),
    over: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "atrasado").length, 0),
    wk: eps.filter(e => e.recordDate >= tdy && e.recordDate <= wE).length,
    ac: cls.filter(c => c.status === "Ativo").length
  };
  const [drill, sDrill] = useState(null);
  const getTasks = s => eps.flatMap(ep => ep.pipeline.map((p, i) => ({ ...p, si: i, sn: STAGES[i], et: ep.title, cn: (cls.find(c => c.id === ep.clientId))?.name || "—", eo: ep }))).filter(t => t.status === s);
  const cards = [
    { l: "Hoje", v: `${tasks.filter(t=>t.date===tdy&&t.status==="feito").length}/${tasks.filter(t=>t.date===tdy).length}`, color: "text-emerald-600", bg: "bg-emerald-50", k: "feito" },
    { l: "Semana", v: `${tasks.filter(t=>t.status==="feito").length}/${tasks.length}`, color: "text-blue-600", bg: "bg-blue-50", k: "em andamento" },
    { l: "Atrasadas", v: tasks.filter(t=>t.status==="atrasado").length, color: "text-red-600", bg: "bg-red-50", k: "atrasado", pulse: tasks.some(t=>t.status==="atrasado") },
    { l: "Clientes", v: st.ac, color: "text-amber-600", bg: "bg-amber-50", k: "ac" },
    { l: "Gravações", v: st.wk, color: "text-purple-600", bg: "bg-purple-50", k: "wk" },
    { l: "Pendências", v: D.pendencies.filter(p=>p.status==="aberta").length, color: "text-orange-600", bg: "bg-orange-50", k: "pendente" },
  ];
  const urgents = pds.filter(p => (p.priority === "urgente" || p.priority === "alta") && p.status === "aberta");
  const upcoming = eps.filter(e => e.recordDate >= tdy && e.recordDate <= wE).sort((a, b) => a.recordDate.localeCompare(b.recordDate));

  return (
    <div className="flex flex-col" style={{minHeight:"calc(100vh - 80px)"}}>
      <PageH title="Central de Comando" sub={new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {cards.map((c, i) => (
          <Card key={i} onClick={() => sDrill(c.k)} className={`p-4 relative overflow-hidden ${c.pulse ? "animate-pulse" : ""}`}>
            <div className={`absolute top-0 left-0 right-0 h-1 ${c.color.replace("text-", "bg-")}`} />
            <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{c.l}</div>
            <div className={`text-3xl font-extrabold ${c.color}`}>{c.v}</div>
          </Card>
        ))}
      </div>

      {drill && (
        <Modal title={drill === "wk" ? "Gravações Semana" : drill === "ac" ? "Clientes Ativos" : `Tarefas: ${drill}`} onClose={() => sDrill(null)} wide>
          {["feito", "em andamento", "pendente", "atrasado"].includes(drill) && getTasks(drill).map((t, i) => (
            <div key={i} className="flex items-center gap-3 p-3 mb-1 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition" onClick={() => { sDrill(null); openEp(t.eo); }}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white ${t.status === "feito" ? "bg-emerald-500" : t.status === "em andamento" ? "bg-blue-500" : t.status === "atrasado" ? "bg-red-500" : "bg-gray-400"}`}>{t.si + 1}</div>
              <div className="flex-1 min-w-0"><div className="text-sm font-semibold truncate">{t.sn}</div><div className="text-xs text-gray-500 truncate">{t.et} · {t.cn}</div></div>
              {t.responsible && <span className="text-xs text-gray-400">👤 {t.responsible}</span>}
              <Ico name="chevR" size={14} className="text-gray-300" />
            </div>
          ))}
          {drill === "wk" && (upcoming.length ? upcoming.map(ep => { const cl = cls.find(c => c.id === ep.clientId); return (
            <div key={ep.id} className="p-3 mb-1 rounded-lg bg-purple-50 hover:bg-purple-100 cursor-pointer transition" onClick={() => { sDrill(null); openEp(ep); }}>
              <div className="text-sm font-semibold">{ep.title}</div>
              <div className="text-xs text-gray-500">{cl?.name} · {fDW(ep.recordDate)} {ep.recordTime}</div>
            </div>);
          }) : <Empty msg="Sem gravações esta semana" />)}
          {drill === "ac" && cls.filter(c => c.status === "Ativo").map(c => (
            <div key={c.id} className="flex justify-between items-center p-3 mb-1 rounded-lg bg-amber-50">
              <div><div className="text-sm font-semibold">{c.name}</div><div className="text-xs text-gray-500">{c.leader} · {c.type}</div></div>
              <WaBtn phone={c.leaderPhone} />
            </div>
          ))}
        </Modal>
      )}


      {/* Task Panel */}
      <Card className="p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-bold">Tarefas da Semana</div>
          <div className="flex gap-1">{[["today","Hoje"],["week","Semana"],["overdue","Atrasadas"]].map(([v,l])=><Btn key={v} variant={taskFl===v?"primary":"secondary"} small onClick={()=>sTF(v)}>{l}</Btn>)}</div>
        </div>
        {(() => {
          const tdy2 = td(); const sun = new Date(); sun.setDate(sun.getDate()-sun.getDay()); const sunStr = sun.toISOString().split("T")[0]; const sat = new Date(sun); sat.setDate(sun.getDate()+6); const satStr = sat.toISOString().split("T")[0];
          let fTasks = tasks;
          if(taskFl==="today") fTasks = tasks.filter(t=>t.date===tdy2);
          else if(taskFl==="week") fTasks = tasks.filter(t=>t.date>=sunStr&&t.date<=satStr);
          else if(taskFl==="overdue") fTasks = tasks.filter(t=>t.status==="atrasado");
          const grouped = {}; fTasks.forEach(t => { if(!grouped[t.date]) grouped[t.date]=[]; grouped[t.date].push(t); });
          const dias = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
          return Object.entries(grouped).sort(([a],[b])=>a.localeCompare(b)).map(([date, dTasks]) => {
            const dt = new Date(date+"T12:00:00"); const dn = dias[dt.getDay()]; const isT = date===tdy2;
            return (<div key={date} className="mb-2">
              <div className="flex items-center gap-2 py-1.5 px-3 bg-gray-50 rounded-lg mb-1"><span className="text-xs font-bold text-gray-500 uppercase">{dn} {fD(date)}</span><span className="text-[10px] text-gray-400">{dTasks.filter(t=>t.status==="feito").length}/{dTasks.length}</span>{isT&&<span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/>}</div>
              {dTasks.map(t => { const cl = D.clients.find(cc=>cc.id===t.clientId); return (
                <div key={t.id} className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg mb-0.5 transition ${t.status==="feito"?"bg-emerald-50 opacity-60":t.status==="atrasado"?"bg-red-50 border-l-2 border-red-500":"bg-white hover:bg-gray-50"}`}>
                  <ClientLogo client={cl} />
                  <div className="flex-1 min-w-0"><div className="text-xs font-semibold truncate">{cl?.name||"—"}</div><div className="text-[11px] text-gray-500 truncate">{t.serviceIcon} {t.serviceLabel}</div></div>
                  <span className="text-[10px] text-gray-400">👤 {t.responsible||"—"}</span>
                  {t.status==="feito"?<span className="text-emerald-500 text-sm">✓</span>:
                    <button onClick={()=>setTasks(p=>p.map(x=>x.id===t.id?{...x,status:"feito",completedAt:new Date().toISOString(),completedBy:user?.name||""}:x))} disabled={t.responsible&&t.responsible!==user?.name&&!canAdmin(user?.role)} className="px-2 py-1 rounded bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 disabled:opacity-30 disabled:cursor-not-allowed transition">Feito</button>}
                </div>); })}
            </div>);
          });
        })()}
        {tasks.length === 0 && <div className="text-center py-6 text-sm text-gray-400">Nenhuma tarefa gerada. Configure frequências nos serviços dos clientes.</div>}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
        <Card className="overflow-hidden flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-50">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-bold">Urgências</span>
            <span className="ml-auto text-sm font-bold text-red-600">{urgents.length}</span>
          </div>
          <div className="p-3 overflow-y-auto flex-1 space-y-1.5">
            {urgents.map(p => { const cl = cls.find(c => c.id === p.clientId); return (
              <div key={p.id} className="p-2.5 border-l-3 border-l-red-500 rounded-r-lg bg-red-50 flex items-start gap-2">
                <ClientLogo client={cl} /><div className="min-w-0 flex-1"><div className="text-sm font-semibold truncate">{p.desc}</div>
                <div className="text-xs text-gray-500 mt-0.5">{cl?.name} · {p.responsible}</div></div>
              </div>);
            })}
            {urgents.length === 0 && <div className="text-center py-4 text-sm text-gray-400">Tudo tranquilo ✨</div>}
          </div>
        </Card>

        <Card className="overflow-hidden flex flex-col">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-50 shrink-0">
            <Ico name="cal" size={14} className="text-purple-500" />
            <span className="text-sm font-bold">Próximas Gravações</span>
          </div>
          <div className="p-3 overflow-y-auto flex-1 space-y-1">
            {upcoming.map(ep => { const cl = cls.find(c => c.id === ep.clientId); return (
              <div key={ep.id} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition" onClick={() => openEp(ep)}>
                <ClientLogo client={cl} /><div className="min-w-0 flex-1"><div className="text-sm font-semibold truncate">{ep.title}</div><div className="text-xs text-gray-400 truncate">{cl?.name} · {fDW(ep.recordDate)}</div></div>
                <span className="text-sm font-bold text-purple-600 font-mono shrink-0 ml-2">{ep.recordTime}</span>
              </div>);
            })}
            {upcoming.length === 0 && <div className="text-center py-4 text-sm text-gray-400">Sem gravações</div>}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ── CLIENTS ──
const ClientForm = ({ data: D, cl, onClose, setData: sD }) => {
  const blank = { id: Date.now(), name: "", project: "", leader: "", leaderPhone: "", leaderEmail: "", intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: "", credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" };
  const [f, sF] = useState(cl || blank);
  const u = (k, v) => sF(p => ({ ...p, [k]: v }));
  const save = () => { if (!f.name) return; const n = { ...f, name: tCase(f.name), project: tCase(f.project || f.name), leader: tCase(f.leader), intermediate: tCase(f.intermediate), leaderEmail: (f.leaderEmail || "").toLowerCase(), intermediateEmail: (f.intermediateEmail || "").toLowerCase() }; if (cl) sD(p => ({ ...p, clients: p.clients.map(c => c.id === cl.id ? n : c) })); else sD(p => ({ ...p, clients: [...p.clients, n] })); onClose(); };
  return (
    <Modal title={cl ? "Editar Cliente" : "Novo Cliente"} onClose={onClose} wide>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4"><Inp label="Nome / Empresa" value={f.name} onChange={v => u("name", v)} placeholder="Nome" /><Inp label="Projeto" value={f.project} onChange={v => u("project", v)} placeholder="Nome do projeto" /></div>
      <div className="bg-gray-50 rounded-lg p-4 mb-3">
        <div className="text-[10px] font-semibold text-gray-500 uppercase mb-2">Líder do Projeto</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3"><Inp label="Nome" value={f.leader} onChange={v => u("leader", v)} placeholder="Nome" /><Inp label="WhatsApp" value={f.leaderPhone} onChange={v => u("leaderPhone", v)} placeholder="11999998888" /><Inp label="Email" value={f.leaderEmail} onChange={v => u("leaderEmail", v)} placeholder="email@empresa.com" /></div>
      </div>
      <div className="bg-gray-50 rounded-lg p-4 mb-3">
        <div className="text-[10px] font-semibold text-gray-500 uppercase mb-2">Intermediário</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3"><Inp label="Nome" value={f.intermediate} onChange={v => u("intermediate", v)} placeholder="Nome" /><Inp label="WhatsApp" value={f.intermediatePhone} onChange={v => u("intermediatePhone", v)} placeholder="11999998888" /><Inp label="Email" value={f.intermediateEmail} onChange={v => u("intermediateEmail", v)} placeholder="email@empresa.com" /></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-3"><Inp label="Tipo" value={f.type} onChange={v => u("type", v)} options={CL_TYPES} /><Inp label="Status" value={f.status} onChange={v => u("status", v)} options={ST_OPTS} /><Inp label="Unidade" value={f.unit} onChange={v => u("unit", v)} options={["Paulista", "Barra Funda"]} /><Inp label="Canal" value={f.channel} onChange={v => u("channel", v)} options={["YouTube", "Instagram", "TikTok", "Spotify", "Outro"]} /></div>
      <div className="grid grid-cols-2 gap-x-3"><Inp label="Link Canal" value={f.channelLink} onChange={v => u("channelLink", v)} placeholder="https://..." /><Inp label="Drive" value={f.driveLink} onChange={v => u("driveLink", v)} placeholder="https://drive..." /><Inp label="Instagram" value={f.instagram} onChange={v => u("instagram", v)} placeholder="@" /><Inp label="TikTok" value={f.tiktok} onChange={v => u("tiktok", v)} placeholder="@" /><Inp label="Spotify" value={f.spotify} onChange={v => u("spotify", v)} placeholder="ID" /><Inp label="YouTube" value={f.youtube} onChange={v => u("youtube", v)} placeholder="Canal" /></div>
      <div className="mb-3"><div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Serviços Contratados</div><ServicesPicker services={f.services || emptyServices()} onChange={v => u("services", v)} allUsers={useAuth().allUsers || []} readOnly={!canAdmin(useAuth().user?.role)} /></div>
      <div className="mb-3"><div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Logo do Cliente</div><div className="flex items-center gap-3"><ClientLogo client={f} size="lg" /><label className="cursor-pointer px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-semibold hover:bg-gray-200 transition">📷 Upload<input type="file" accept="image/*" className="hidden" onChange={async e => { const fl = e.target.files?.[0]; if (!fl) return; const b = await resizeImage(fl, 200, 200); u("logoBase64", b); }} /></label>{f.logoBase64 && <button onClick={() => u("logoBase64", "")} className="text-xs text-red-500">Remover</button>}</div></div>
      <Inp label="Observações" value={f.notes} onChange={v => u("notes", v)} textarea />
      <div className="flex gap-2 justify-end mt-3"><Btn variant="secondary" onClick={onClose}>Cancelar</Btn><Btn onClick={save}>Salvar</Btn></div>
    </Modal>
  );
};

const ClientsPage = ({ data: D, setData: sD, openEp }) => {
  const { user, isMob } = useAuth();
  const [search, sS] = useState("");
  const [modal, sM] = useState(null);
  const flt = D.clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.leader.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <PageH title="Clientes" sub={`${D.clients.length} cadastrados`}>{canAdmin(user.role) && <Btn onClick={() => sM("new")}><Ico name="plus" size={14} /> Novo</Btn>}</PageH>
      <div className="relative max-w-xs mb-4">
        <Ico name="search" size={14} className="absolute left-3 top-3 text-gray-400" />
        <input value={search} onChange={e => sS(e.target.value)} placeholder="Buscar..." className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none" />
      </div>
      
      {/* Mobile client cards */}
      {isMob && <div className="space-y-2">
        {flt.map(c => (
          <Card key={c.id} className="p-3">
            <div className="flex items-center gap-3">
              <ClientLogo client={c} size="md" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{c.name}</div>
                <div className="text-xs text-gray-400 truncate">{c.leader || "—"}</div>
                <div className="flex gap-1.5 mt-1 items-center flex-wrap">
                  <Badge color={c.status === "Ativo" ? "green" : "gray"}>{c.status}</Badge>
                  {c.unit && <Badge color={c.unit === "Paulista" ? "red" : "orange"}>{c.unit}</Badge>}
                </div>
              </div>
              {canAdmin(user.role) && <button onClick={() => sM(c)} className="p-1.5 rounded hover:bg-gray-100"><Ico name="edit" size={14} className="text-gray-400" /></button>}
            </div>
          </Card>
        ))}
        {flt.length === 0 && <Empty msg="Nenhum cliente" />}
      </div>}
      {!isMob && <Card className="overflow-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead><tr className="border-b-2 border-gray-100">{["Cliente", "Líder", "WhatsApp", "Status", ""].map(h => <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase">{h}</th>)}</tr></thead>
          <tbody>{flt.map(c => (
            <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
              <td className="px-4 py-3"><div className="flex items-center gap-2"><ClientLogo client={c} /><div><div className="font-semibold">{c.name}</div><div className="text-xs text-gray-400">{c.project}</div></div></div></td>
              <td className="px-4 py-3">{c.leader}{c.intermediate && <div className="text-xs text-gray-400">↳ {c.intermediate}</div>}</td>
              <td className="px-4 py-3"><WaBtn phone={c.leaderPhone} /></td>
              <td className="px-4 py-3"><Badge color={c.status === "Ativo" ? "green" : "gray"}>{c.status}</Badge></td>
              <td className="px-4 py-3">
                <div className="flex gap-1">
                  {canAdmin(user.role) && <button onClick={() => sM(c)} className="p-1.5 rounded hover:bg-gray-100 transition"><Ico name="edit" size={14} className="text-gray-400" /></button>}
                  {canDel(user.role) && <button onClick={() => { if (confirm(`Excluir "${c.name}"?`)) sD(p => ({ ...p, clients: p.clients.filter(x => x.id !== c.id) })); }} className="p-1.5 rounded hover:bg-red-50 transition"><Ico name="trash" size={14} className="text-red-400" /></button>}
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
        {flt.length === 0 && <Empty msg="Nenhum cliente" />}
      </Card>}
      {modal && <ClientForm data={D} setData={sD} cl={modal === "new" ? null : modal} onClose={() => sM(null)} />}
    </div>
  );
};

// ── EPISODES ──
const EpisodesPage = ({ data: D, setData: sD, openEp }) => {
  const [search, sS] = useState("");
  const flt = D.episodes.filter(ep => { const cl = D.clients.find(c => c.id === ep.clientId); return ep.title.toLowerCase().includes(search.toLowerCase()) || (cl?.name || "").toLowerCase().includes(search.toLowerCase()); });
  return (
    <div>
      <PageH title="Projetos" sub={`${D.episodes.length} episódios`} />
      <div className="relative max-w-xs mb-4"><Ico name="search" size={14} className="absolute left-3 top-3 text-gray-400" /><input value={search} onChange={e => sS(e.target.value)} placeholder="Buscar..." className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none" /></div>
      {flt.length === 0 ? <Empty msg="Nenhum episódio" /> : <div className="space-y-2">{flt.map(ep => {
        const cl = D.clients.find(c => c.id === ep.clientId); const done = ep.pipeline.filter(s => s.status === "feito").length; const pct = Math.round(done / ep.pipeline.length * 100);
        return (
          <Card key={ep.id} onClick={() => openEp(ep)} className="p-4">
            <div className="flex justify-between items-center">
              <div className="min-w-0"><div className="text-sm font-bold truncate">{ep.title}</div><div className="text-xs text-gray-500 mt-0.5 truncate">{cl?.name} · {fDW(ep.recordDate)} {ep.recordTime} · 👤 {ep.responsible}{cl?.unit && <span className={`ml-1.5 px-1.5 py-0.5 rounded text-[9px] font-bold ${cl.unit==="Barra Funda"?"bg-blue-100 text-blue-700":"bg-red-100 text-red-700"}`}>{cl.unit}</span>}</div></div>
              <div className="flex items-center gap-3 shrink-0 ml-3">
                <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full rounded-full ${pct === 100 ? "bg-emerald-500" : "bg-red-500"}`} style={{ width: `${pct}%` }} /></div>
                <span className="text-xs font-bold font-mono text-gray-500">{pct}%</span>
                <Ico name="chevR" size={14} className="text-gray-300" />
              </div>
            </div>
            <div className="flex gap-0.5 mt-2">{ep.pipeline.map((s, i) => <div key={i} className={`flex-1 h-1 rounded-full ${s.status === "feito" ? "bg-emerald-400" : s.status === "em andamento" ? "bg-blue-400" : s.status === "atrasado" ? "bg-red-400" : "bg-gray-200"}`} />)}</div>
          </Card>
        );
      })}</div>}
    </div>
  );
};

// ── EPISODE DETAIL ──
const EpDetail = ({ episode: ep0, data: D, setData: sD, onClose }) => {
  const ep = D.episodes.find(e => e.id === ep0.id) || ep0;
  const cl = D.clients.find(c => c.id === ep.clientId);
  const { user, allUsers } = useAuth();
  const [linkIn, sLI] = useState({});
  const upd = (idx, u) => sD(p => ({ ...p, episodes: p.episodes.map(e => e.id !== ep.id ? e : { ...e, pipeline: e.pipeline.map((s, i) => i === idx ? { ...s, ...u, updatedAt: td() } : s) }) }));
  return (
    <Modal title={ep.title} onClose={onClose} wide>
      <div className="flex gap-2 mb-4 flex-wrap items-center">
        {cl?.leaderPhone && <WaBtn phone={cl.leaderPhone} />}
        {canDel(user.role) && <Btn small variant="danger" onClick={() => { if (confirm(`Excluir "${ep.title}"?`)) { sD(p => ({ ...p, episodes: p.episodes.filter(x => x.id !== ep.id) })); onClose(); } }}>Excluir</Btn>}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[["Cliente", cl?.name], ["Gravação", fDT(ep.recordDate, ep.recordTime)], ["Duração", ep.duration], ["Responsável", ep.responsible]].map(([l, v]) => (
          <div key={l} className="p-3 bg-gray-50 rounded-lg"><div className="text-[9px] text-gray-400 uppercase font-semibold">{l}</div><div className="text-sm font-semibold mt-0.5">{v || "—"}</div></div>
        ))}
      </div>
      <div className="text-sm font-bold mb-3">Esteira de Produção</div>
      <div className="space-y-1.5">
        {ep.pipeline.map((st, idx) => (
          <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg border ${st.status === "feito" ? "bg-emerald-50 border-emerald-200" : st.status === "em andamento" ? "bg-blue-50 border-blue-200" : st.status === "atrasado" ? "bg-red-50 border-red-200" : "bg-gray-50 border-gray-100"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm ${st.status === "feito" ? "bg-emerald-500 text-white" : "bg-white border-2 border-gray-200"}`}>{st.status === "feito" ? "✓" : S_ICO[idx]}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold">{STAGES[idx]}</div>
              <div className="text-xs text-gray-500 flex gap-3 flex-wrap mt-0.5">
                <select value={st.responsible || ""} onChange={e => upd(idx, {responsible: e.target.value})} className="text-xs bg-transparent border-b border-gray-300 focus:border-red-500 outline-none py-0.5 cursor-pointer"><option value="">Atribuir...</option>{(allUsers||[]).map(u => <option key={u.id} value={u.name}>{u.name}</option>)}</select>
                {st.updatedAt && <span>{fD(st.updatedAt)}</span>}
                {st.link && <a href={st.link} target="_blank" rel="noopener noreferrer" className="text-blue-500">📎 Abrir</a>}
                {st.pendingReason && <span className="text-amber-600">{st.pendingReason}</span>}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {statusBadge(st.status)}
              {st.status === "feito" && canAdmin(user.role) && <Btn small variant="ghost" onClick={() => upd(idx, { status: "pendente", link: "" })}><Ico name="undo" size={12} /> Desfazer</Btn>}
              {st.status !== "feito" && (linkIn[idx] !== undefined ? (
                <div className="flex gap-1"><input value={linkIn[idx]} onChange={e => sLI(p => ({ ...p, [idx]: e.target.value }))} placeholder="Link" className="px-2 py-1 border border-gray-200 rounded text-xs w-24" /><Btn small variant="success" onClick={() => { upd(idx, { status: "feito", link: linkIn[idx] }); sLI(p => { const n = { ...p }; delete n[idx]; return n; }); }}>✓</Btn></div>
              ) : <Btn small variant="success" disabled={st.responsible && st.responsible !== user.name && !canAdmin(user.role)} title={st.responsible && st.responsible !== user.name && !canAdmin(user.role) ? "Apenas o responsável pode concluir" : ""} onClick={() => sLI(p => ({ ...p, [idx]: "" }))}>Feito</Btn>)}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

// ── CALENDAR ──
const CalendarPage = ({ data: D, openEp }) => {
  const { isMob } = useAuth();
  const [cur, sCur] = useState(new Date());
  const [uf, sUF] = useState("all");
  const [dayDetail, sDayD] = useState(null);
  const m = cur.getMonth(), y = cur.getFullYear();
  const f = new Date(y, m, 1).getDay();
  const numDays = new Date(y, m + 1, 0).getDate();
  const cells = [...Array(f).fill(null), ...Array.from({ length: numDays }, (_, i) => new Date(y, m, i + 1))];
  const tdy = td();
  const ms = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const nav = d => { const n = new Date(cur); n.setMonth(n.getMonth() + d); sCur(n); };
  const getEvts = dateStr => D.episodes.filter(e => e.recordDate === dateStr).filter(e => { if (uf === "all") return true; const client = D.clients.find(c => c.id === e.clientId); return client?.unit === uf; });
  const pillStyle = cl => cl?.unit === "Paulista" ? "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100" : cl?.unit === "Barra Funda" ? "bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100" : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100";
  const dotColor = cl => cl?.unit === "Paulista" ? "bg-red-500" : cl?.unit === "Barra Funda" ? "bg-orange-500" : "bg-gray-400";

  return (
    <div>
      <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
        <div><h1 className="text-2xl font-extrabold text-gray-900">Agenda</h1></div>
        <div className="flex gap-2 items-center flex-wrap">
          {[{ value: "all", label: "Todas", dot: "bg-gray-500" }, { value: "Paulista", label: "Paulista", dot: "bg-red-500" }, { value: "Barra Funda", label: "Barra Funda", dot: "bg-orange-500" }].map(fl => (
            <button key={fl.value} onClick={() => sUF(fl.value)} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${uf === fl.value ? "bg-gray-900 text-white shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}>
              <span className={`w-2.5 h-2.5 rounded-full ${fl.dot} shrink-0`} />{fl.label}
            </button>
          ))}
          <Btn variant="secondary" small onClick={() => sCur(new Date())}>Hoje</Btn>
        </div>
      </div>

      <Card className="overflow-hidden" style={{ minHeight: "calc(100vh - 180px)" }}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <button onClick={() => nav(-1)} className="p-2 rounded-lg hover:bg-gray-100 transition"><Ico name="chevL" size={18} className="text-gray-500" /></button>
          <span className="text-base font-bold">{ms[m]} {y}</span>
          <button onClick={() => nav(1)} className="p-2 rounded-lg hover:bg-gray-100 transition"><Ico name="chevR" size={18} className="text-gray-500" /></button>
        </div>
        {!isMob && <div className="grid grid-cols-7 border-b border-gray-100">{["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d, i) => <div key={i} className="p-2 text-center text-xs font-semibold text-gray-400">{d}</div>)}</div>}
        {!isMob && <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            if (!day) return <div key={i} className="min-h-[110px] bg-gray-50/30 border-r border-b border-gray-100" />;
            const dateStr = day.toISOString().split("T")[0];
            const isToday = dateStr === tdy;
            const evts = getEvts(dateStr);
            const allEvts = D.episodes.filter(e => e.recordDate === dateStr);
            return (
              <div key={i} className={`min-h-[110px] p-2 border-r border-b border-gray-100 ${isToday ? "bg-red-50/40" : "bg-white"}`}>
                <div className={`text-[11px] mb-2 ${isToday ? "font-bold text-red-600" : "text-gray-400 font-medium"}`}>{day.getDate()}</div>
                <div className="space-y-1">
                  {evts.slice(0, 3).map(ep => { const cl = D.clients.find(c => c.id === ep.clientId); return (
                    <div key={ep.id} onClick={e => { e.stopPropagation(); openEp(ep); }} className={`${pillStyle(cl)} px-2 py-1.5 rounded-md text-[10px] font-bold cursor-pointer truncate leading-tight transition`} title={`${ep.recordTime} — ${cl?.name || "?"} (${cl?.unit || "Sem unidade"})`}>
                      {ep.recordTime} {cl?.name || "—"}
                    </div>
                  ); })}
                  {evts.length > 3 && <button onClick={e => { e.stopPropagation(); sDayD(dateStr); }} className="text-[10px] text-red-500 font-bold hover:underline">+{evts.length - 3} mais</button>}
                  {evts.length === 0 && uf !== "all" && allEvts.length > 0 && <div className="text-[9px] text-gray-300 italic">filtrado</div>}
                </div>
              </div>
            );
          })}
        </div>}

        {/* Mobile list */}
        {isMob && <div className="p-3 space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto">
          {(() => { const r = []; for(let ii=1;ii<=numDays;ii++){const ds2=`${y}-${String(m+1).padStart(2,"0")}-${String(ii).padStart(2,"0")}`;const ev=getEvts(ds2);if(ev.length>0)r.push({dt:ds2,ev});}return r; })().map(({dt:dd,ev}) => (
            <div key={dd}><div className={`text-xs font-bold uppercase mb-1.5 ${dd===tdy?"text-red-600":"text-gray-400"}`}>{fDW(dd)} {dd===tdy&&"— Hoje"}</div>
              <div className="space-y-1">{ev.map(ep => { const cl=D.clients.find(cc=>cc.id===ep.clientId); return(
                <div key={ep.id} onClick={()=>openEp(ep)} className={`${cl?.unit==="Paulista"?"border-l-4 border-l-red-500 bg-red-50":cl?.unit==="Barra Funda"?"border-l-4 border-l-orange-500 bg-orange-50":"border-l-4 border-l-gray-300 bg-gray-50"} p-3 rounded-r-lg cursor-pointer hover:shadow-sm transition`}>
                  <div className="flex items-center gap-2"><ClientLogo client={cl} /><div className="flex-1 min-w-0"><div className="text-sm font-semibold truncate">{cl?.name||ep.title}</div><div className="text-xs text-gray-500">{ep.recordTime} · 👤 {ep.responsible}</div></div><Ico name="chevR" size={14} className="text-gray-300 shrink-0"/></div>
                </div>);})}</div>
            </div>
          ))}
          {(() => { let ct=0; for(let ii=1;ii<=numDays;ii++){ct+=getEvts(`${y}-${String(m+1).padStart(2,"0")}-${String(ii).padStart(2,"0")}`).length;} return ct; })()===0 && <div className="text-center py-8 text-gray-400 text-sm">Sem gravações</div>}
        </div>}
      </Card>

      {dayDetail && (
        <Modal title={`Gravações — ${fD(dayDetail)}`} onClose={() => sDayD(null)}>
          {getEvts(dayDetail).map(ep => { const cl = D.clients.find(c => c.id === ep.clientId); return (
            <div key={ep.id} onClick={() => { sDayD(null); openEp(ep); }} className="flex items-center gap-3 p-3 mb-1 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition">
              <div className={`w-2 h-8 rounded-full ${dotColor(cl)} shrink-0`} />
              <ClientLogo client={cl} />
              <div className="flex-1 min-w-0"><div className="text-sm font-semibold truncate">{ep.title}</div><div className="text-xs text-gray-500">{ep.recordTime} · 👤 {ep.responsible}</div></div>
              <Badge color={cl?.unit === "Paulista" ? "red" : "orange"}>{cl?.unit || "—"}</Badge>
            </div>
          ); })}
          {getEvts(dayDetail).length === 0 && <Empty msg="Nenhum evento para este filtro" />}
        </Modal>
      )}
    </div>
  );
};

// ── DELIVERIES ──
const DeliveriesPage = ({ data: D }) => {
  const items = D.episodes.flatMap(ep => { const cl = D.clients.find(c => c.id === ep.clientId); const r = []; if (ep.includesEdited) r.push({ t: "Editado", ep: ep.title, cl: cl?.name, dl: ep.editDeadline, st: ep.pipeline[4]?.status }); if (ep.includesCortes) r.push({ t: "Cortes", ep: ep.title, cl: cl?.name, dl: ep.cortesDeadline, st: ep.pipeline[6]?.status }); return r; }).sort((a, b) => (a.dl || "z").localeCompare(b.dl || "z"));
  return (
    <div>
      <PageH title="Entregas" />
      {items.length === 0 ? <Empty msg="Nenhuma entrega pendente" /> : (
        <Card className="overflow-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead><tr className="border-b-2 border-gray-100">{["Tipo", "Episódio", "Cliente", "Prazo", "Status"].map(h => <th key={h} className="text-left px-4 py-3 text-[10px] font-semibold text-gray-400 uppercase">{h}</th>)}</tr></thead>
            <tbody>{items.map((d, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                <td className="px-4 py-3 font-semibold">{d.t}</td>
                <td className="px-4 py-3">{d.ep}</td>
                <td className="px-4 py-3">{d.cl}</td>
                <td className="px-4 py-3">{dlBadge(d.dl)} <span className="text-xs text-gray-500 ml-1">{fD(d.dl)}</span></td>
                <td className="px-4 py-3">{statusBadge(d.st || "pendente")}</td>
              </tr>
            ))}</tbody>
          </table>
        </Card>
      )}
    </div>
  );
};

// ── LINKS ──
const LinksPage = ({ data: D }) => (
  <div>
    <PageH title="Links" />
    <div className="space-y-2">{D.clients.map(c => (
      <Card key={c.id} className="p-4">
        <div className="font-semibold text-sm mb-2">{c.name}</div>
        <div className="flex gap-2 flex-wrap">
          {c.driveLink && <a href={c.driveLink} target="_blank" rel="noopener noreferrer" className="text-xs px-2.5 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-gray-600 no-underline">📁 Drive</a>}
          {c.channelLink && <a href={c.channelLink} target="_blank" rel="noopener noreferrer" className="text-xs px-2.5 py-1 bg-red-50 rounded-lg hover:bg-red-100 transition text-red-600 no-underline">▶️ Canal</a>}
          {c.instagram && <a href={`https://instagram.com/${c.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="text-xs px-2.5 py-1 bg-pink-50 rounded-lg hover:bg-pink-100 transition text-pink-600 no-underline">📷 {c.instagram}</a>}
          {c.tiktok && <a href={`https://tiktok.com/${c.tiktok.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="text-xs px-2.5 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-gray-600 no-underline">🎵 {c.tiktok}</a>}
        </div>
      </Card>
    ))}</div>
  </div>
);

// ── PACKAGES ──
const PkgForm = ({ data: D, pkg, onClose, setData: sD }) => {
  const [f, sF] = useState(pkg || { id: Date.now(), clientId: D.clients[0]?.id, name: "", services: emptyServices(), episodes: 0, hours: 0, validity: "", price: 0, notes: "" });
  const u = (k, v) => sF(p => ({ ...p, [k]: v }));
  const save = () => {
    if (pkg) sD(p => ({ ...p, packages: p.packages.map(x => x.id === pkg.id ? f : x) }));
    else { sD(p => { const uc = p.clients.map(cl => cl.id === f.clientId ? { ...cl, services: Object.fromEntries(Object.entries(cl.services || emptyServices()).map(([k, v]) => [k, { active: (typeof v === 'object' ? v.active : v) || (typeof f.services[k] === 'object' ? f.services[k]?.active : f.services[k]) || false, frequency: (typeof v === 'object' ? v.frequency : '') || (typeof f.services[k] === 'object' ? f.services[k]?.frequency : '') || '' }])) } : cl); return { ...p, packages: [...p.packages, f], clients: uc }; }); }
    onClose();
  };
  return (
    <Modal title={pkg ? "Editar Pacote" : "Novo Pacote"} onClose={onClose} wide>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4"><Inp label="Cliente" value={f.clientId} onChange={v => u("clientId", parseInt(v))} options={D.clients.map(c => ({ value: c.id, label: c.name }))} /><Inp label="Nome do Pacote" value={f.name} onChange={v => u("name", v)} placeholder="Ex: Pacote Completo" /></div>
      <div className="mb-3"><div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Serviços Inclusos</div><ServicesPicker services={f.services || emptyServices()} onChange={v => u("services", v)} allUsers={useAuth().allUsers || []} readOnly={!canAdmin(useAuth().user?.role)} /></div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3"><Inp label="Episódios" value={f.episodes} onChange={v => u("episodes", parseInt(v) || 0)} type="number" /><Inp label="Horas" value={f.hours} onChange={v => u("hours", parseInt(v) || 0)} type="number" /><Inp label="Vigência" value={f.validity} onChange={v => u("validity", v)} options={PKG_VALIDITY} /><Inp label="Valor (R$)" value={f.price} onChange={v => u("price", parseFloat(v) || 0)} type="number" /></div>
      <Inp label="Observações" value={f.notes} onChange={v => u("notes", v)} textarea />
      <div className="flex gap-2 justify-end mt-3"><Btn variant="secondary" onClick={onClose}>Cancelar</Btn><Btn onClick={save}>Salvar</Btn></div>
    </Modal>
  );
};

const PackagesPage = ({ data: D, setData: sD }) => {
  const { user } = useAuth();
  const [modal, sM] = useState(null);
  return (
    <div>
      <PageH title="Pacotes" sub={`${D.packages.length} pacotes`}>{canAdmin(user.role) && <Btn onClick={() => sM("new")}><Ico name="plus" size={14} /> Novo</Btn>}</PageH>
      {D.packages.length === 0 ? <Empty msg="Nenhum pacote cadastrado" /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{D.packages.map(pk => { const cl = D.clients.find(c => c.id === pk.clientId); return (
          <Card key={pk.id} className="p-4">
            <div className="flex justify-between"><div><div className="font-bold text-sm">{cl?.name || "—"}</div><div className="text-sm font-semibold text-red-600 mt-0.5">{pk.name || pk.type || "Pacote"}</div></div>
              <div className="flex gap-1"><button onClick={() => sM(pk)} className="p-1 rounded hover:bg-gray-100"><Ico name="edit" size={14} className="text-gray-400" /></button>{canDel(user.role) && <button onClick={() => { if (confirm("Excluir?")) sD(p => ({ ...p, packages: p.packages.filter(x => x.id !== pk.id) })); }} className="p-1 rounded hover:bg-red-50"><Ico name="trash" size={14} className="text-red-400" /></button>}</div></div>
            <div className="flex gap-1.5 mt-2 flex-wrap text-xs"><span className="text-gray-500">📹 {pk.episodes} eps</span><span className="text-gray-500">⏱ {pk.hours}h</span>{pk.validity && <Badge color="blue">{pk.validity}</Badge>}{pk.price > 0 && canAdmin(user.role) && <Badge color="green">R$ {pk.price.toLocaleString("pt-BR")}</Badge>}{pk.services && SERVICES_CATALOG.filter(s => pk.services?.[s.key]?.active).slice(0,3).map(s => <Badge key={s.key} color="gray">{s.icon} {s.label.split(" ")[0]}</Badge>)}</div>
          </Card>); })}</div>)}
      {modal && <PkgForm data={D} setData={sD} pkg={modal === "new" ? null : modal} onClose={() => sM(null)} />}
    </div>
  );
};

// ── PENDENCIES ──
const PendenciesPage = ({ data: D, setData: sD }) => {
  const { user } = useAuth();
  const [fl, sFl] = useState("aberta");
  const flt = D.pendencies.filter(p => !fl || p.status === fl);
  return (
    <div>
      <PageH title="Pendências" sub={`${D.pendencies.filter(p => p.status === "aberta").length} abertas`} />
      <div className="flex gap-2 mb-4">{[["aberta", "Abertas"], ["resolvida", "Resolvidas"], ["", "Todas"]].map(([v, l]) => <Btn key={v} variant={fl === v ? "primary" : "secondary"} small onClick={() => sFl(v)}>{l}</Btn>)}</div>
      <div className="space-y-2">{flt.map(p => { const cl = D.clients.find(c => c.id === p.clientId); return (
        <Card key={p.id} className={`p-3 border-l-4 ${p.priority === "urgente" ? "border-l-red-500" : "border-l-orange-400"}`}>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <div className="min-w-0"><div className="text-sm font-semibold">{p.desc}</div><div className="text-xs text-gray-500 mt-0.5">{cl?.name} · {p.responsible} · {fD(p.due)}</div></div>
            <div className="flex gap-2 items-center shrink-0">
              {p.autoGenerated && <Badge color="purple">Auto</Badge>}{priBadge(p.priority)}
              {p.status === "aberta" && <Btn small variant="success" onClick={() => sD(pr => ({ ...pr, pendencies: pr.pendencies.map(x => x.id === p.id ? { ...x, status: "resolvida" } : x) }))}>Resolver</Btn>}
              {p.status === "resolvida" && <Badge color="green">Resolvida</Badge>}
              {canDel(user.role) && <Btn small variant="danger" onClick={() => { if (confirm("Excluir?")) sD(pr => ({ ...pr, pendencies: pr.pendencies.filter(x => x.id !== p.id) })); }}>×</Btn>}
            </div>
          </div>
        </Card>); })}</div>
      {flt.length === 0 && <Empty msg="Nenhuma pendência" />}
    </div>
  );
};

// ── VISITS ──
const VisitForm = ({ onClose, onSave }) => {
  const [f, sF] = useState({ id: Date.now(), name: "", project: "", phone: "", email: "", date: "", time: "", notes: "", status: "agendada", assignedTo: "Suelen Camargo", unit: "", interests: emptyServices() });
  const u = (k, v) => sF(p => ({ ...p, [k]: v }));
  return (
    <Modal title="Agendar Visita" onClose={onClose}>
      <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-xs mb-4">Após visita, converta em cliente com 1 clique!</div>
      <div className="grid grid-cols-2 gap-x-3"><Inp label="Nome" value={f.name} onChange={v => u("name", v)} /><Inp label="Projeto" value={f.project} onChange={v => u("project", v)} /><Inp label="WhatsApp" value={f.phone} onChange={v => u("phone", v)} /><Inp label="Email" value={f.email} onChange={v => u("email", v)} /><Inp label="Data" value={f.date} onChange={v => u("date", v)} type="date" /><Inp label="Horário" value={f.time} onChange={v => u("time", v)} type="time" /></div>
      <Inp label="Unidade de Interesse" value={f.unit} onChange={v => u("unit", v)} options={["Paulista", "Barra Funda"]} />
      <div className="mb-3"><div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">Interesses de Contratação</div><ServicesPicker services={f.interests || emptyServices()} onChange={v => u("interests", v)} /></div>
      <Inp label="Observações" value={f.notes} onChange={v => u("notes", v)} textarea />
      <div className="flex gap-2 justify-end mt-3"><Btn variant="secondary" onClick={onClose}>Cancelar</Btn><Btn onClick={() => { if (!f.name) return; onSave(f); }}>Agendar</Btn></div>
    </Modal>
  );
};

const VisitsPage = ({ data: D, setData: sD }) => {
  const { user } = useAuth();
  const [modal, sM] = useState(null);
  const convert = v => { const nc = { id: Date.now(), name: tCase(v.name), project: tCase(v.project || v.name), leader: tCase(v.name), leaderPhone: v.phone, leaderEmail: v.email, intermediate: "", intermediatePhone: "", intermediateEmail: "", type: "Podcast", status: "Ativo", channel: "", channelLink: "", driveLink: "", instagram: "", tiktok: "", spotify: "", youtube: "", hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false, bgColor: "#fff", scenarioNotes: "", prodNotes: "", notes: `Convertido de visita ${fD(td())}`, credentials: {}, services: emptyServices(), unit: "", logoBase64: "", conteudoRedesFrequencia: "" }; sD(p => ({ ...p, clients: [...p.clients, nc], visits: p.visits.map(x => x.id === v.id ? { ...x, status: "convertido" } : x) })); };
  return (
    <div>
      <PageH title="Visitas" sub={`${D.visits.length} visitas`}><Btn onClick={() => sM("new")}><Ico name="plus" size={14} /> Agendar</Btn></PageH>
      <div className="space-y-2">{D.visits.map(v => (
        <Card key={v.id} className={`p-4 border-l-4 ${v.status === "agendada" ? "border-l-blue-500" : v.status === "convertido" ? "border-l-emerald-500" : "border-l-gray-400"}`}>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <div><div className="font-bold text-sm">{v.name}</div><div className="text-xs text-gray-500 mt-0.5">{v.project} · {fDT(v.date, v.time)}</div>
              <div className="flex gap-2 mt-2 flex-wrap"><WaBtn phone={v.phone} />{v.email && <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">{v.email}</span>}</div>
              {v.interests && <div className="flex gap-1 mt-1.5 flex-wrap">{SERVICES_CATALOG.filter(s => v.interests?.[s.key]?.active).map(s => <span key={s.key} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">{s.icon} {s.label.split(" ")[0]}</span>)}</div>}
              {v.notes && <div className="text-xs text-gray-400 mt-2 italic">{v.notes}</div>}</div>
            <div className="flex gap-2 items-center flex-wrap shrink-0">
              <>{v.unit && <Badge color={v.unit==="Paulista"?"red":"orange"}>{v.unit}</Badge>}<Badge color={v.status === "agendada" ? "blue" : v.status === "convertido" ? "green" : "gray"}>{v.status === "agendada" ? "Agendada" : v.status === "convertido" ? "→ Cliente" : "Realizada"}</Badge></>
              {v.status === "agendada" && <Btn small variant="success" onClick={() => sD(p => ({ ...p, visits: p.visits.map(x => x.id === v.id ? { ...x, status: "realizada" } : x) }))}>Realizada</Btn>}
              {v.status === "realizada" && <Btn small onClick={() => convert(v)}>→ Cliente</Btn>}
              {canDel(user.role) && <Btn small variant="danger" onClick={() => { if (confirm("Excluir?")) sD(p => ({ ...p, visits: p.visits.filter(x => x.id !== v.id) })); }}>×</Btn>}
            </div>
          </div>
        </Card>
      ))}</div>
      {D.visits.length === 0 && <Empty msg="Nenhuma visita" />}
      {modal && <VisitForm onClose={() => sM(null)} onSave={f => { sD(p => ({ ...p, visits: [...p.visits, { ...f, name: tCase(f.name), project: tCase(f.project) }] })); sM(null); }} />}
    </div>
  );
};

// ── REPORTS ──
const Reports = ({ data: D }) => {
  const eps = D.episodes; const tot = eps.length;
  const statusDist = { feito: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "feito").length, 0), "em andamento": eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "em andamento").length, 0), pendente: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "pendente").length, 0), atrasado: eps.reduce((s, e) => s + e.pipeline.filter(p => p.status === "atrasado").length, 0) };
  const totalTasks = Object.values(statusDist).reduce((a, b) => a + b, 0) || 1;
  const clDemand = D.clients.map(c => ({ n: c.name, v: eps.filter(e => e.clientId === c.id).length })).filter(c => c.v > 0).sort((a, b) => b.v - a.v).slice(0, 10);
  const maxD = Math.max(...clDemand.map(c => c.v), 1);
  const colors = { feito: "bg-emerald-500", "em andamento": "bg-blue-500", pendente: "bg-gray-300", atrasado: "bg-red-500" };

  return (
    <div>
      <PageH title="Relatórios" sub="Métricas operacionais" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="p-5">
          <div className="font-bold text-sm mb-4">Distribuição de Tarefas</div>
          <div className="flex h-5 rounded-lg overflow-hidden mb-3">{Object.entries(statusDist).filter(([, v]) => v > 0).map(([k, v]) => <div key={k} className={`${colors[k]} transition-all`} style={{ width: `${(v / totalTasks) * 100}%` }} />)}</div>
          <div className="flex gap-4 flex-wrap">{Object.entries(statusDist).map(([k, v]) => <div key={k} className="flex items-center gap-1.5 text-xs"><div className={`w-3 h-3 rounded-sm ${colors[k]}`} /><span className="text-gray-600">{k}: <strong>{v}</strong> ({Math.round(v / totalTasks * 100)}%)</span></div>)}</div>
        </Card>
        <Card className="p-5">
          <div className="font-bold text-sm mb-4">Demanda por Cliente</div>
          <div className="space-y-2">{clDemand.map(c => (
            <div key={c.n} className="flex items-center gap-2"><div className="w-20 text-xs font-medium text-gray-700 truncate">{c.n}</div><div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-red-500 rounded-full" style={{ width: `${(c.v / maxD) * 100}%` }} /></div><span className="text-xs font-bold text-gray-500 font-mono w-6 text-right">{c.v}</span></div>
          ))}</div>
        </Card>
      </div>
    </div>
  );
};

// ── AI CHAT (Smart extraction + API fallback) ──
const extractClientData = (text) => {
  const dados = {};
  // Name
  const namePatterns = [/(?:nome|cliente|empresa|programa|podcast)[:\s]+([A-ZÀ-Ú][a-zà-ú]+(?: [A-ZÀ-Ú][a-zà-ú]+)+)/i, /(?:chama|é o|é a)\s+([A-ZÀ-Ú][a-zà-ú]+(?: [A-ZÀ-Ú][a-zà-ú]+)+)/i];
  for (const p of namePatterns) { const m = text.match(p); if (m) { dados.name = m[1].trim(); break; } }
  if (!dados.name) { const m = text.match(/\b([A-ZÀ-Ú][a-zà-ú]+(?:\s+(?:de|da|do|dos|das|e)?\s*[A-ZÀ-Ú][a-zà-ú]+){1,5})\b/); if (m) dados.name = m[1]; }
  // Email
  const emailM = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailM) dados.email = emailM[0];
  // Phone
  const phoneM = text.match(/(?:\(?\d{2}\)?\s?)?\d{4,5}[-.\s]?\d{4}/);
  if (phoneM) dados.phone = phoneM[0];
  // Project
  const projM = text.match(/(?:projeto|programa|podcast|canal)[:\s]+([^\n,;]+)/i);
  if (projM) dados.project = projM[1].trim();
  // Type
  const low = text.toLowerCase();
  if (low.includes("marketing")) dados.type = "Marketing";
  else if (low.includes("institucional")) dados.type = "Institucional";
  else if (low.includes("podcast")) dados.type = "Podcast";
  // Instagram
  const igM = text.match(/@([a-zA-Z0-9._]+)/);
  if (igM) dados.instagram = "@" + igM[1];
  // Schedule notes
  const schedM = text.match(/(?:grava|gravação|horário|dia|agenda)[:\s]+([^\n]+)/i);
  if (schedM) dados.schedule = schedM[1].trim();
  // Leader / contact
  const leaderM = text.match(/(?:líder|lider|responsável|responsavel|contato)[:\s]+([^\n,;]+)/i);
  if (leaderM) dados.leader = leaderM[1].trim();
  return dados;
};

const AiChat = ({ data: D, setData: sD }) => {
  const [msgs, sM] = useState([{
    role: "assistant",
    content: "Olá! 🎙️ Sou o assistente do WA Estúdio.\n\n**Cadastro rápido** — Cole os dados do cliente:\n\"Studio X, email contato@studiox.com, telefone (11) 98765-4321, podcast, grava segundas 15h, @studiox_pod\"\n\n**Consultas** — Pergunte sobre clientes, agenda, prazos, entregas ou pendências.\n\nVou extrair tudo automaticamente! 👇"
  }]);
  const [input, sI] = useState("");
  const [ld, sL] = useState(false);
  const [extracted, sEx] = useState(null);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const txt = input;
    sM(p => [...p, { role: "user", content: txt }]);
    sI("");
    sL(true);

    // Try smart extraction first
    const dados = extractClientData(txt);
    const fields = [];
    if (dados.name) fields.push(`**Nome:** ${dados.name}`);
    if (dados.email) fields.push(`**Email:** ${dados.email}`);
    if (dados.phone) fields.push(`**WhatsApp:** ${dados.phone}`);
    if (dados.project) fields.push(`**Projeto:** ${dados.project}`);
    if (dados.type) fields.push(`**Tipo:** ${dados.type}`);
    if (dados.instagram) fields.push(`**Instagram:** ${dados.instagram}`);
    if (dados.schedule) fields.push(`**Agenda:** ${dados.schedule}`);
    if (dados.leader) fields.push(`**Responsável:** ${dados.leader}`);

    if (fields.length >= 2) {
      // Enough data extracted — show preview
      sEx(dados);
      const response = `Encontrei os seguintes dados:\n\n${fields.join("\n")}\n\n${fields.length < 4 ? "⚠️ Alguns campos não foram identificados. Envie mais informações para complementar.\n\n" : ""}✅ Clique em **\"Cadastrar Cliente\"** para salvar, ou envie mais dados para complementar.`;
      sM(p => [...p, { role: "assistant", content: response }]);
      sL(false);
      return;
    }

    if (dados.name && fields.length === 1) {
      // Only name — ask for more
      sEx(dados);
      sM(p => [...p, { role: "assistant", content: `Identifiquei o nome **${dados.name}**. Envie mais dados como telefone, email, tipo de projeto, horário de gravação...` }]);
      sL(false);
      return;
    }

    // No extraction match — use API for queries about the studio
    try {
      const ctx = JSON.stringify({
        clients: D.clients.map(c => ({ name: c.name, project: c.project, leader: c.leader, status: c.status, notes: c.prodNotes, type: c.type })),
        episodes: D.episodes.slice(0, 40).map(e => ({ title: e.title, client: D.clients.find(c => c.id === e.clientId)?.name, date: e.recordDate, time: e.recordTime, status: e.status })),
        pendencias: D.pendencies.filter(p => p.status === "aberta").map(p => ({ desc: p.desc, resp: p.responsible, pri: p.priority, prazo: p.due })),
        visitas: D.visits.map(v => ({ nome: v.name, data: v.date, status: v.status })),
        hoje: td()
      });
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: `Você é o assistente IA do WA Estúdio, um estúdio de podcasts em São Paulo. Responda SEMPRE em português BR. Use **negrito** para destacar. Use emojis. Seja direto e útil.\n\nDados do estúdio:\n${ctx}\n\nHoje: ${new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}.\n\nVocê pode responder sobre: clientes, episódios, prazos, entregas, pendências, agenda. Para cadastrar, oriente o usuário a colar os dados (nome, telefone, email, tipo, agenda).`,
          messages: [{ role: "user", content: txt }]
        })
      });
      const data = await resp.json();
      const aiText = data.content?.map(c => c.text || "").join("\n") || "Não consegui processar. Tente novamente.";
      sM(p => [...p, { role: "assistant", content: aiText }]);
    } catch {
      // Fallback local responses
      const low = txt.toLowerCase();
      let fb = "Posso ajudar com:\n\n📝 **Cadastrar** — cole dados do cliente\n📊 **Status** — resumo do estúdio\n📅 **Agenda** — próximas gravações\n⚠️ **Atrasados** — pendências\n👥 **Clientes** — listar todos";

      if (low.includes("status") || low.includes("resumo")) {
        const ac = D.clients.filter(c => c.status === "Ativo").length;
        const ov = D.episodes.filter(e => e.pipeline.some(s => s.status === "atrasado")).length;
        const op = D.pendencies.filter(p => p.status === "aberta").length;
        fb = `📊 **Resumo:**\n\n• **${ac}** clientes ativos\n• **${D.episodes.length}** episódios\n• **${ov}** com atrasos\n• **${op}** pendências abertas`;
      } else if (low.includes("cliente")) {
        fb = `👥 **${D.clients.length} clientes:**\n\n${D.clients.map(c => `• **${c.name}** — ${c.status} ${c.prodNotes ? "(" + c.prodNotes + ")" : ""}`).join("\n")}`;
      } else if (low.includes("agenda") || low.includes("gravação") || low.includes("próxim")) {
        const up = D.episodes.filter(e => e.recordDate >= td() && e.recordDate <= oD(7)).sort((a, b) => a.recordDate.localeCompare(b.recordDate));
        fb = up.length ? `📅 **${up.length} gravações esta semana:**\n\n${up.slice(0, 10).map(e => `• **${e.title}** — ${fDW(e.recordDate)} ${e.recordTime}`).join("\n")}` : "📅 Sem gravações esta semana.";
      } else if (low.includes("atrasad") || low.includes("pendên") || low.includes("urgente")) {
        const op = D.pendencies.filter(p => p.status === "aberta");
        fb = op.length ? `⚠️ **${op.length} pendências:**\n\n${op.slice(0, 8).map(p => `• [${p.priority.toUpperCase()}] ${p.desc}`).join("\n")}` : "✅ Nenhuma pendência aberta!";
      }
      // Search by client name
      const found = D.clients.filter(c => low.includes(c.name.toLowerCase()));
      if (found.length > 0) {
        fb = found.map(c => {
          const eps = D.episodes.filter(e => e.clientId === c.id);
          return `🎙️ **${c.name}** (${c.status})\n👤 ${c.leader || "—"}\n📊 ${eps.length} episódios\n${c.prodNotes ? "📝 " + c.prodNotes : ""}`;
        }).join("\n\n");
      }
      sM(p => [...p, { role: "assistant", content: fb }]);
    }
    sL(false);
  };

  const handleRegister = () => {
    if (!extracted?.name) return;
    const nc = {
      id: Date.now(), name: tCase(extracted.name), project: tCase(extracted.project || extracted.name),
      leader: tCase(extracted.leader || extracted.name),
      leaderPhone: extracted.phone ? extracted.phone.replace(/\D/g, "") : "",
      leaderEmail: extracted.email ? extracted.email.toLowerCase() : "",
      intermediate: "", intermediatePhone: "", intermediateEmail: "",
      type: extracted.type || "Podcast", status: "Em Negociação",
      channel: "", channelLink: "", driveLink: "",
      instagram: extracted.instagram || "", tiktok: "", spotify: "", youtube: "",
      hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false,
      bgColor: "#fff", scenarioNotes: "",
      prodNotes: extracted.schedule || "", notes: "Cadastrado via Chat IA", credentials: {}
    };
    sD(p => ({ ...p, clients: [...p.clients, nc] }));
    sM(p => [...p, { role: "assistant", content: `✅ **Cliente "${nc.name}" cadastrado com sucesso!**\n\nStatus: Em Negociação\nEdite os detalhes na aba **Clientes**.` }]);
    sEx(null);
  };

  const handleReset = () => {
    sM([{ role: "assistant", content: "Chat reiniciado! 🎙️ Cole os dados do próximo cliente. 👇" }]);
    sEx(null); sI("");
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 80px)" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">🎙️ Chat IA — Cadastro Rápido</h1>
          <p className="text-sm text-gray-400 mt-0.5">Cole os dados do cliente e a IA organiza para você</p>
        </div>
        <Btn variant="secondary" small onClick={handleReset}><Ico name="x" size={14} /> Limpar</Btn>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-red-600 text-white rounded-2xl rounded-br-sm" : "bg-gray-100 text-gray-800 rounded-2xl rounded-bl-sm"}`}>
                {m.content.split(/\*\*(.*?)\*\*/g).map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
              </div>
            </div>
          ))}

          {extracted && extracted.name && (
            <div className="flex justify-center py-2">
              <button onClick={handleRegister} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-bold text-sm shadow-lg shadow-red-200 hover:bg-red-700 hover:scale-[1.02] transition-all">
                <Ico name="plus" size={16} /> Cadastrar Cliente
              </button>
            </div>
          )}

          {ld && <div className="flex gap-1.5 px-4 py-2"><span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" /><span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: ".15s" }} /><span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: ".3s" }} /></div>}
          <div ref={endRef} />
        </div>

        <div className="p-3 border-t border-gray-100 flex gap-2">
          <input
            value={input} onChange={e => sI(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) handleSend(); }}
            placeholder="Cole dados do cliente ou pergunte sobre o estúdio..."
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:border-red-500 outline-none transition bg-white"
          />
          <Btn onClick={handleSend} disabled={ld || !input.trim()} className="px-5 py-3 rounded-xl"><Ico name="send" size={18} /></Btn>
        </div>
      </Card>
    </div>
  );
};

// ── GOOGLE CAL ──
const GCalPage = ({ data: D, setData: sD }) => {
  const sy = D.calSync; const [ld, sL] = useState(false);
  return (
    <div>
      <PageH title="Google Calendar" />
      <Card className="p-5 mb-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3"><Ico name="globe" size={20} className={sy.connected ? "text-emerald-500" : "text-red-500"} /><div><div className="text-sm font-bold">{sy.connected ? "Conectado" : "Desconectado"}</div><div className="text-xs text-gray-400">{sy.calId}</div></div></div>
          <Btn small onClick={() => { sL(true); setTimeout(() => { sL(false); sD(p => ({ ...p, calSync: { ...p.calSync, lastSync: new Date().toISOString(), log: [{ ts: new Date().toISOString(), act: "sync", ok: true, msg: `${p.clients.length} clientes sincronizados` }, ...p.calSync.log] } })); }, 1500); }} disabled={ld}><Ico name="sync" size={14} />{ld ? "Sincronizando..." : "Sincronizar"}</Btn>
        </div>
        <div className="text-sm font-semibold mb-2">Log:</div>
        <div className="space-y-1">{sy.log.map((l, i) => (
          <div key={i} className="flex items-center gap-2 py-1.5 text-xs border-b border-gray-50">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${l.ok ? "bg-emerald-500" : "bg-red-500"}`} />
            <span className="text-gray-400 font-mono text-[10px]">{new Date(l.ts).toLocaleString("pt-BR")}</span>
            <span>{l.msg}</span>
          </div>
        ))}</div>
      </Card>
    </div>
  );
};

// ── BACKUP/RESTORE UTILS ──
const exportToJSON = (data, allUsers, deadlines, tasks) => {
  const payload = { _waStudioBackup: true, tasks: tasks || [], version: "5.0", exportedAt: new Date().toISOString(), data, users: allUsers, deadlines };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = `wa-studio-backup-${td()}.json`; a.click();
  URL.revokeObjectURL(url);
};

const exportToCSV = (data) => {
  const sheets = {};
  // Clients
  sheets.clientes = data.clients.map(c => ({
    id: c.id, nome: c.name, projeto: c.project, lider: c.leader, telefone_lider: c.leaderPhone, email_lider: c.leaderEmail,
    intermediario: c.intermediate, telefone_inter: c.intermediatePhone, email_inter: c.intermediateEmail,
    tipo: c.type, status: c.status, canal: c.channel, link_canal: c.channelLink, drive: c.driveLink,
    instagram: c.instagram, tiktok: c.tiktok, spotify: c.spotify, youtube: c.youtube,
    logo: c.hasLogo ? "sim" : "nao", vinheta: c.hasVinheta ? "sim" : "nao", gc: c.hasGC ? "sim" : "nao", qr: c.hasQR ? "sim" : "nao", ao_vivo: c.isLive ? "sim" : "nao",
    notas_producao: c.prodNotes, observacoes: c.notes
  }));
  // Episodes
  sheets.episodios = data.episodes.map(e => {
    const cl = data.clients.find(c => c.id === e.clientId);
    const pipeStr = e.pipeline.map((s, i) => `${STAGES[i]}:${s.status}`).join(" | ");
    return { id: e.id, titulo: e.title, cliente: cl?.name || "", data_gravacao: e.recordDate, horario: e.recordTime, duracao: e.duration, responsavel: e.responsible, status: e.status, inclui_editado: e.includesEdited ? "sim" : "nao", inclui_cortes: e.includesCortes ? "sim" : "nao", prazo_edicao: e.editDeadline, prazo_cortes: e.cortesDeadline, drive: e.driveLink, notas: e.notes, pipeline: pipeStr };
  });
  // Pendencies
  sheets.pendencias = data.pendencies.map(p => {
    const cl = data.clients.find(c => c.id === p.clientId);
    return { id: p.id, cliente: cl?.name || "", descricao: p.desc, responsavel: p.responsible, prioridade: p.priority, status: p.status, criado: p.created, prazo: p.due };
  });
  // Packages
  sheets.pacotes = data.packages.map(pk => {
    const cl = data.clients.find(c => c.id === pk.clientId);
    return { id: pk.id, cliente: cl?.name || "", tipo: pk.type, episodios: pk.episodes, horas: pk.hours, bruto: pk.bruto ? "sim" : "nao", editado: pk.edited ? "sim" : "nao", cortes: pk.cortes ? "sim" : "nao", qtd_cortes: pk.cortesQty, observacoes: pk.notes };
  });
  // Visits
  sheets.visitas = data.visits.map(v => ({ id: v.id, nome: v.name, projeto: v.project, telefone: v.phone, email: v.email, data: v.date, horario: v.time, notas: v.notes, status: v.status, responsavel: v.assignedTo }));

  // Generate CSV for each sheet and zip into one download
  Object.entries(sheets).forEach(([name, rows]) => {
    if (rows.length === 0) return;
    const headers = Object.keys(rows[0]);
    const csvContent = [headers.join(";"), ...rows.map(r => headers.map(h => { const v = String(r[h] || "").replace(/"/g, '""'); return v.includes(";") || v.includes("\n") ? `"${v}"` : v; }).join(";"))].join("\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `wa-${name}-${td()}.csv`; a.click();
    URL.revokeObjectURL(url);
  });
};

// ── SETTINGS ──
const SettingsPage = ({ allUsers: au, setAllUsers: sAU, deadlines: dl, setDeadlines: sDL, data: D, setData: sD }) => {
  const { user } = useAuth();
  const isAdmin = canAdmin(user.role);
  const [userModal, sUM] = useState(null);
  const [importMsg, sIM] = useState(null);
  const fileRef = useRef(null);

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const raw = ev.target.result;
        // Try JSON backup first
        if (file.name.endsWith(".json")) {
          const parsed = JSON.parse(raw);
          if (parsed._waStudioBackup && parsed.data) {
            if (!confirm(`Restaurar backup de ${new Date(parsed.exportedAt).toLocaleDateString("pt-BR")}?\n\nIsso substituirá TODOS os dados atuais.\n\n${parsed.data.clients?.length || 0} clientes\n${parsed.data.episodes?.length || 0} episódios\n${parsed.data.pendencies?.length || 0} pendências\n${parsed.data.packages?.length || 0} pacotes\n${parsed.data.visits?.length || 0} visitas`)) return;
            sD(parsed.data);
            if (parsed.users) sAU(parsed.users);
            if (parsed.deadlines) sDL(parsed.deadlines);
            sIM({ ok: true, msg: `✅ Backup restaurado! ${parsed.data.clients?.length || 0} clientes, ${parsed.data.episodes?.length || 0} episódios carregados.` });
          } else {
            sIM({ ok: false, msg: "❌ Arquivo JSON não é um backup válido do WA Estúdio." });
          }
        }
        // CSV import for clients
        else if (file.name.endsWith(".csv")) {
          const lines = raw.split("\n").filter(l => l.trim());
          if (lines.length < 2) { sIM({ ok: false, msg: "❌ CSV vazio." }); return; }
          const headers = lines[0].split(";").map(h => h.trim().toLowerCase().replace(/"/g, ""));
          const nameIdx = headers.findIndex(h => h === "nome" || h === "name");
          if (nameIdx === -1) { sIM({ ok: false, msg: "❌ CSV precisa ter coluna 'nome'." }); return; }
          const emailIdx = headers.findIndex(h => h.includes("email"));
          const phoneIdx = headers.findIndex(h => h.includes("telefone") || h.includes("whatsapp") || h.includes("phone"));
          const projIdx = headers.findIndex(h => h.includes("projeto") || h.includes("project"));
          const typeIdx = headers.findIndex(h => h.includes("tipo") || h.includes("type"));
          const statusIdx = headers.findIndex(h => h.includes("status"));
          const liderIdx = headers.findIndex(h => h.includes("lider") || h.includes("líder") || h.includes("leader"));
          const notesIdx = headers.findIndex(h => h.includes("notas") || h.includes("observ") || h.includes("notes"));
          const igIdx = headers.findIndex(h => h.includes("instagram"));

          let imported = 0;
          const newClients = [];
          for (let i = 1; i < lines.length; i++) {
            const vals = lines[i].split(";").map(v => v.trim().replace(/^"|"$/g, ""));
            const name = vals[nameIdx];
            if (!name) continue;
            // Check duplicate
            if (D.clients.some(c => c.name.toLowerCase() === name.toLowerCase())) continue;
            newClients.push({
              id: Date.now() + i, name: tCase(name), project: tCase(projIdx >= 0 ? vals[projIdx] || name : name),
              leader: liderIdx >= 0 ? tCase(vals[liderIdx] || "") : "",
              leaderPhone: phoneIdx >= 0 ? (vals[phoneIdx] || "").replace(/\D/g, "") : "",
              leaderEmail: emailIdx >= 0 ? (vals[emailIdx] || "").toLowerCase() : "",
              intermediate: "", intermediatePhone: "", intermediateEmail: "",
              type: typeIdx >= 0 ? vals[typeIdx] || "Podcast" : "Podcast",
              status: statusIdx >= 0 ? vals[statusIdx] || "Ativo" : "Ativo",
              channel: "", channelLink: "", driveLink: "",
              instagram: igIdx >= 0 ? vals[igIdx] || "" : "",
              tiktok: "", spotify: "", youtube: "",
              hasLogo: false, hasVinheta: false, hasGC: false, hasQR: false, isLive: false,
              bgColor: "#fff", scenarioNotes: "",
              prodNotes: notesIdx >= 0 ? vals[notesIdx] || "" : "",
              notes: "Importado via CSV", credentials: {}
            });
            imported++;
          }
          if (imported > 0) {
            sD(p => ({ ...p, clients: [...p.clients, ...newClients] }));
            sIM({ ok: true, msg: `✅ ${imported} cliente(s) importados do CSV! Duplicatas ignoradas.` });
          } else {
            sIM({ ok: false, msg: "⚠️ Nenhum cliente novo para importar (todos já existem ou CSV vazio)." });
          }
        } else {
          sIM({ ok: false, msg: "❌ Formato não suportado. Use .json (backup completo) ou .csv (clientes)." });
        }
      } catch (err) {
        console.error(err);
        sIM({ ok: false, msg: "❌ Erro ao ler arquivo: " + err.message });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div>
      <PageH title="Configurações" />

      {/* Profile */}
      <Card className="p-5 mb-4">
        <div className="text-sm font-bold mb-4">Seu Perfil</div>
        <div className="flex items-center gap-4">
          <div className="relative group"><Avatar user={au.find(u=>u.id===user.id)||user} size="lg" />
            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition cursor-pointer"><span className="text-white text-xs">📷</span><input type="file" accept="image/*" className="hidden" onChange={e => { const fl=e.target.files?.[0]; if(!fl)return; resizeImage(fl,100,100).then(b => sAU(p=>p.map(u=>u.id===user.id?{...u,photoBase64:b}:u))); }} /></label>
          </div>
          <div><div className="font-bold text-lg">{user.name}</div><div className="text-sm text-gray-500">{user.email}</div><div className="text-xs text-red-600 font-semibold capitalize mt-0.5">{user.role}</div></div>
        </div>
      </Card>

      {/* Backup & Restore */}
      {isAdmin && (
        <Card className="p-5 mb-4">
          <div className="text-sm font-bold mb-1">Backup & Restauração</div>
          <p className="text-xs text-gray-400 mb-4">Exporte todos os dados para backup. Importe backup JSON completo ou CSV de clientes.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <button onClick={() => exportToJSON(D, au, dl, [])} className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition border border-gray-200 cursor-pointer">
              <span className="text-2xl">📦</span>
              <span className="text-sm font-bold text-gray-700">Backup JSON</span>
              <span className="text-[10px] text-gray-400 text-center">Todos os dados em 1 arquivo. Restauração completa.</span>
            </button>
            <button onClick={() => exportToCSV(D)} className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition border border-gray-200 cursor-pointer">
              <span className="text-2xl">📊</span>
              <span className="text-sm font-bold text-gray-700">Exportar CSVs</span>
              <span className="text-[10px] text-gray-400 text-center">Clientes, episódios, pendências, pacotes, visitas.</span>
            </button>
            <button onClick={() => fileRef.current?.click()} className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition border border-blue-200 cursor-pointer">
              <span className="text-2xl">📥</span>
              <span className="text-sm font-bold text-blue-700">Importar</span>
              <span className="text-[10px] text-blue-400 text-center">JSON (backup) ou CSV (clientes)</span>
            </button>
          </div>
          <input ref={fileRef} type="file" accept=".json,.csv" onChange={handleImport} className="hidden" />

          {importMsg && (
            <div className={`px-4 py-3 rounded-lg text-sm mb-2 ${importMsg.ok ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
              {importMsg.msg}
              <button onClick={() => sIM(null)} className="ml-3 text-xs underline">fechar</button>
            </div>
          )}

          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-700">
            <strong>💡 Dica:</strong> Antes de atualizar o sistema, exporte o **Backup JSON**. Depois de atualizar, importe o arquivo para restaurar todos os dados.
          </div>
        </Card>
      )}

      {/* User Management */}
      {isAdmin && (
        <Card className="p-5 mb-4">
          <div className="flex justify-between items-center mb-4">
            <div className="text-sm font-bold">Gestão de Usuários</div>
            <Btn small onClick={() => sUM({ id: Date.now(), name: "", email: "", pw: "wa2024", role: "operador", ini: "", _isNew: true })}><Ico name="plus" size={12} /> Novo</Btn>
          </div>
          <div className="space-y-2">{au.map(usr => (
            <div key={usr.id} className="flex items-center gap-3 py-2 border-b border-gray-50">
              <div className="relative group shrink-0"><Avatar user={usr} />
              {isAdmin && <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition cursor-pointer"><span className="text-white text-[8px]">📷</span><input type="file" accept="image/*" className="hidden" onChange={e=>{const fl=e.target.files?.[0];if(!fl)return;resizeImage(fl,100,100).then(b=>sAU(p=>p.map(u=>u.id===usr.id?{...u,photoBase64:b}:u)));}} /></label>}
            </div><div className="flex-1 min-w-0"><div className="text-sm font-semibold">{usr.name}</div><div className="text-xs text-gray-400">{usr.email}</div></div>
              <span className="text-xs capitalize text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{usr.role}</span>
              <button onClick={() => sUM({ ...usr, _isNew: false })} className="p-1 rounded hover:bg-gray-100"><Ico name="edit" size={14} className="text-gray-400" /></button>
              {usr.id !== user.id && <button onClick={() => { if (confirm(`Remover ${usr.name}?`)) sAU(p => p.filter(x => x.id !== usr.id)); }} className="p-1 rounded hover:bg-red-50"><Ico name="trash" size={14} className="text-red-400" /></button>}
            </div>
          ))}</div>
        </Card>
      )}

      {/* Deadlines */}
      {isAdmin && (
        <Card className="p-5 mb-4">
          <div className="text-sm font-bold mb-4">Prazos Automáticos (dias após gravação)</div>
          <div className="grid grid-cols-3 gap-3">
            {[["Episódio Editado", "editDays"], ["Cortes", "cortesDays"], ["Publicação", "pubDays"]].map(([l, k]) => (
              <div key={k} className="bg-gray-50 rounded-lg p-3"><div className="text-[10px] text-gray-400 uppercase font-semibold mb-2">{l}</div>
                <div className="flex items-center gap-2"><input type="number" value={dl[k]} onChange={e => sDL(p => ({ ...p, [k]: parseInt(e.target.value) || 0 }))} className="w-16 px-2 py-1.5 border border-gray-200 rounded text-center text-lg font-bold font-mono" /><span className="text-sm text-gray-500">dias</span></div></div>
            ))}
          </div>
        </Card>
      )}

      {/* Data Stats */}
      <Card className="p-5 mb-4">
        <div className="text-sm font-bold mb-3">Dados no Sistema</div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[["Clientes", D.clients.length, "👥"], ["Episódios", D.episodes.length, "🎬"], ["Pendências", D.pendencies.length, "⚠️"], ["Pacotes", D.packages.length, "📦"], ["Visitas", D.visits.length, "🏢"]].map(([l, v, ico]) => (
            <div key={l} className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-xl mb-1">{ico}</div>
              <div className="text-2xl font-extrabold text-gray-800">{v}</div>
              <div className="text-[10px] text-gray-400 uppercase font-semibold">{l}</div>
            </div>
          ))}
        </div>
      </Card>

      {userModal && (
        <Modal title={userModal._isNew ? "Novo Usuário" : "Editar Usuário"} onClose={() => sUM(null)}>
          <Inp label="Nome" value={userModal.name} onChange={v => sUM(p => ({ ...p, name: v, ini: v.split(" ").filter(Boolean).map(w => w[0]).join("").toUpperCase().substring(0, 2) }))} placeholder="Nome completo" />
          <Inp label="Email" value={userModal.email} onChange={v => sUM(p => ({ ...p, email: v }))} placeholder="email@wa.com" />
          <Inp label="Senha" value={userModal.pw} onChange={v => sUM(p => ({ ...p, pw: v }))} type={userModal._isNew ? "text" : "password"} />
          <Inp label="Função" value={userModal.role} onChange={v => sUM(p => ({ ...p, role: v }))} options={ROLES.map(r => ({ value: r, label: r.charAt(0).toUpperCase() + r.slice(1) }))} />
          <div className="flex gap-2 justify-end mt-4"><Btn variant="secondary" onClick={() => sUM(null)}>Cancelar</Btn><Btn onClick={() => { if (!userModal.name || !userModal.email) return; if (userModal._isNew) sAU(p => [...p, { ...userModal, _isNew: undefined }]); else sAU(p => p.map(x => x.id === userModal.id ? { ...userModal, _isNew: undefined } : x)); sUM(null); }}>{userModal._isNew ? "Criar" : "Salvar"}</Btn></div>
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════
// ═══ MAIN APP ═══
// ═══════════════════════
export default function App() {
  const [user, sU] = useState(() => { try { const s = localStorage.getItem("wa_user"); return s ? JSON.parse(s) : null; } catch { return null; } });
  const [pg, sPg] = useState(() => localStorage.getItem("wa_page") || "dashboard");
  const [data, sD] = useState(() => { try { const s = localStorage.getItem("wa_data"); return s ? JSON.parse(s) : null; } catch { return null; } });
  const [selEp, sSE] = useState(null);
  const [allUsers, sAU] = useState(() => { try { const s = localStorage.getItem("wa_users"); return s ? JSON.parse(s) : [...defaultUsers]; } catch { return [...defaultUsers]; } });
  const [deadlines, sDL] = useState(() => { try { const s = localStorage.getItem("wa_deadlines"); return s ? JSON.parse(s) : { editDays: 3, cortesDays: 5, pubDays: 7, riskDays: 2 }; } catch { return { editDays: 3, cortesDays: 5, pubDays: 7, riskDays: 2 }; } });
  const [mm, setMM] = useState(false);
  const [isMob, setIMob] = useState(typeof window!=='undefined'&&window.innerWidth<768);
  useEffect(()=>{const h=()=>setIMob(window.innerWidth<768);window.addEventListener('resize',h);return()=>window.removeEventListener('resize',h);},[]);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem("wa_collapsed") === "true");
  const [tasks, setTasks] = useState(() => { try { const s = localStorage.getItem("wa_tasks"); return s ? JSON.parse(s) : []; } catch { return []; } });

  // Persist to localStorage
  useEffect(() => { if (user) localStorage.setItem("wa_user", JSON.stringify(user)); else localStorage.removeItem("wa_user"); }, [user]);
  useEffect(() => { localStorage.setItem("wa_page", pg); }, [pg]);
  useEffect(() => { if (data) localStorage.setItem("wa_data", JSON.stringify(data)); }, [data]);
  useEffect(() => { localStorage.setItem("wa_users", JSON.stringify(allUsers)); }, [allUsers]);
  useEffect(() => { localStorage.setItem("wa_deadlines", JSON.stringify(deadlines)); }, [deadlines]);
  useEffect(() => { localStorage.setItem("wa_collapsed", collapsed ? "true" : "false"); }, [collapsed]);
  useEffect(() => { localStorage.setItem("wa_tasks", JSON.stringify(tasks)); }, [tasks]);

  // Generate sample data only on first ever load
  useEffect(() => { if (!data) { const sample = mkSample(); sD(sample); } }, []);
  useEffect(() => { if(!data) return; const gen = generateWeekTasks(data.clients, tasks); if(gen.length>0) setTasks(p=>[...p,...gen]); }, [data?.clients]);
  useEffect(() => { const iv = setInterval(() => { const todayStr = td(); setTasks(p => p.map(t => { if(t.status==="pendente" && t.date < todayStr){ if(data && !data.pendencies.find(pp=>pp.id==="pend_"+t.id)){ sD(prev=>({...prev,pendencies:[...prev.pendencies,{id:"pend_"+t.id,clientId:t.clientId,desc:`${t.serviceIcon} ${t.serviceLabel} — não concluída em ${fD(t.date)}`,responsible:t.responsible,priority:"alta",status:"aberta",created:td(),due:t.date,autoGenerated:true}]})); } return{...t,status:"atrasado"}; } return t; })); },60000); return()=>clearInterval(iv); }, [data]);

  const login = u => sU(u);
  const logout = () => { sU(null); sPg("dashboard"); localStorage.removeItem("wa_user"); };

  if (!user) return <AuthCtx.Provider value={{ user: null, login, logout, allUsers, isMob }}><Login /></AuthCtx.Provider>;
  if (!data) return <div className="flex items-center justify-center h-screen text-gray-500">Carregando...</div>;

  const pages = {
    dashboard: <Dashboard data={data} openEp={sSE} tasks={tasks} setTasks={setTasks} />,
    clients: <ClientsPage data={data} setData={sD} openEp={sSE} />,
    calendar: <CalendarPage data={data} openEp={sSE} />,
    episodes: <EpisodesPage data={data} setData={sD} openEp={sSE} />,
    deliveries: <DeliveriesPage data={data} />,
    links: <LinksPage data={data} />,
    packages: <PackagesPage data={data} setData={sD} />,
    pendencies: <PendenciesPage data={data} setData={sD} />,
    visits: <VisitsPage data={data} setData={sD} />,
    reports: <Reports data={data} />,
    aichat: <AiChat data={data} setData={sD} />,
    gcal: <GCalPage data={data} setData={sD} />,
    settings: <SettingsPage allUsers={allUsers} setAllUsers={sAU} deadlines={deadlines} setDeadlines={sDL} data={data} setData={sD} />,
  };

  return (
    <AuthCtx.Provider value={{ user, login, logout, allUsers, isMob }}>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        {!isMob && <Sidebar pg={pg} sP={sPg} collapsed={collapsed} toggle={() => setCollapsed(!collapsed)} />}
        {/* Mobile header */}
        {isMob && <header className="fixed top-0 left-0 right-0 h-14 bg-gray-950 flex items-center justify-between px-4 z-50">
          <div className="flex items-center gap-2"><img src={LOGO} alt="WA" className="w-7 h-7 rounded-md" /><span className="text-sm font-bold text-red-500">WA Estúdio</span></div>
          <button onClick={() => setMM(true)} className="text-white p-1"><Ico name="menu" size={24} /></button>
        </header>}
        {/* Mobile drawer */}
        {mm && isMob && <div className="fixed inset-0 z-[9998] flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMM(false)} />
          <aside className="relative w-[280px] bg-gray-950 h-full overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
              <div className="flex items-center gap-2"><img src={LOGO} alt="WA" className="w-8 h-8 rounded-md" /><span className="text-sm font-bold text-red-500">WA Estúdio</span></div>
              <button onClick={() => setMM(false)} className="text-gray-400 hover:text-white"><Ico name="x" size={20} /></button>
            </div>
            <nav className="flex-1 py-2">{NAV.map(n => (<button key={n.id} onClick={() => { sPg(n.id); setMM(false); }} className={`flex items-center gap-3 w-full px-4 py-3 text-sm transition ${pg === n.id ? "bg-red-600/20 text-red-400 font-semibold" : "text-gray-400 hover:bg-white/5"}`}><Ico name={n.ic} size={18} /><span>{n.l}</span></button>))}</nav>
            <div className="p-4 border-t border-white/10"><div className="flex items-center gap-2.5 mb-3"><Avatar user={user} /><div><div className="text-xs font-semibold text-white">{user.name.split(" ")[0]}</div><div className="text-[10px] text-gray-500 capitalize">{user.role}</div></div></div>
              <button onClick={() => { logout(); setMM(false); }} className="flex items-center gap-2 text-red-400 text-xs w-full"><Ico name="logout" size={14} /> Sair</button></div>
          </aside>
        </div>}
        <main className={`transition-all duration-300 min-h-screen ${isMob ? "pt-16 px-3 pb-4" : "p-5 " + (collapsed ? "ml-[64px]" : "ml-[220px]")}`}>
          {pages[pg] || pages.dashboard}
        </main>
        {selEp && <EpDetail episode={selEp} data={data} setData={sD} onClose={() => sSE(null)} />}
      </div>
    </AuthCtx.Provider>
  );
}
