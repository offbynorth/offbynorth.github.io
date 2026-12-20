const select = s => document.querySelector(s);
const strip = select('.strip');
function shift(direction) {
  const max = strip.scrollWidth - strip.clientWidth;
  const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
  const end = strip.scrollLeft >= max - 2;
  const start = strip.scrollLeft <= 2;
  strip.scrollTo({left: direction > 0 && end ? 0 : direction < 0 && start ? max : strip.scrollLeft + direction * step});
}
select('#back').onclick = () => shift(-1);
select('#next').onclick = () => shift(1);
const dialog = select('dialog'), video = select('video'), photo = select('dialog img');
function preview(image) {
  video.hidden = !!image;
  photo.hidden = !image;
  if (image) {photo.src = image.src; photo.alt = image.alt;}
  dialog.showModal();
  if (!image) video.play().catch(() => {});
}
for (const shot of strip.children) shot.onclick = () => preview(shot.querySelector('img'));
select('#watch').onclick = () => preview();
select('.close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
dialog.onclose = () => { video.pause(); video.currentTime = 0; };
