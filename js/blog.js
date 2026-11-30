/* Blog yazı sayfaları: okuma çubuğu ve içindekilerde aktif başlık */
(function () {
  var art = document.querySelector(".bx-art");
  if (!art) return;
  var hs = [].slice.call(art.querySelectorAll("h2[id]"));
  var links = [].slice.call(document.querySelectorAll(".bx-toc a[href^='#']"));
  var mt = document.querySelector(".bx-toc-m");
  if (mt) mt.addEventListener("click", function (e) { if (e.target.closest("a")) mt.open = false; });
  var bar = document.createElement("div");
  bar.className = "bx-prog"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  var last = "", tick = false;
  function spy() {
    if (!hs.length) return;
    var id = hs[0].id;
    for (var i = 0; i < hs.length; i++) { if (hs[i].getBoundingClientRect().top < 140) id = hs[i].id; else break; }
    if (id !== last) { last = id; links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); }); }
  }
  function prog() {
    tick = false;
    var r = art.getBoundingClientRect(), h = r.height - innerHeight * 0.6;
    bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, -r.top / Math.max(1, h))) + ")";
    spy();
  }
  addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(prog); } }, { passive: true });
  prog();
})();
