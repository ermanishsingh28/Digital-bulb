const bulb = document.querySelector('.bulb');
const onBtn = document.querySelector('.switch-on');
const offBtn = document.querySelector('.switch-off');
const holder = document.querySelector('.holder');
const socketLed = document.querySelector('.socket-led');
const switches = document.querySelectorAll('.switch');

function setOn() {
  bulb.classList.remove('off'); bulb.classList.add('on');
  holder.classList.add('on'); holder.classList.remove('off');
  socketLed.classList.add('on');
  switches.forEach(s => s.classList.remove('active'));
  onBtn.classList.add('active');
  onBtn.setAttribute('aria-pressed', 'true');
  offBtn.setAttribute('aria-pressed', 'false');
}

function setOff() {
  bulb.classList.remove('on'); bulb.classList.add('off');
  holder.classList.remove('on'); holder.classList.add('off');
  socketLed.classList.remove('on');
  switches.forEach(s => s.classList.remove('active'));
  offBtn.classList.add('active');
  onBtn.setAttribute('aria-pressed', 'false');
  offBtn.setAttribute('aria-pressed', 'true');
}

onBtn.addEventListener('click', setOn);
offBtn.addEventListener('click', setOff);

/* Optional: keyboard accessibility */
document.addEventListener('keydown', (e) => {
  if (e.key === 'o' || e.key === 'O') setOn();
  if (e.key === 'f' || e.key === 'F') setOff();
});
