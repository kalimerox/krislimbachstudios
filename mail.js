/* The email address is stored encoded, so simple address harvesters find nothing in the page source */
document.querySelectorAll('[data-mail]').forEach(function (n) {
  var m = atob(n.getAttribute('data-mail').split('').reverse().join(''));
  var a = document.createElement('a');
  a.href = 'mailto:' + m;
  a.textContent = m;
  n.textContent = '';
  n.appendChild(a);
});
