// Shows an "Edit this page" button to people who are signed in to the site editor (/admin/) in this browser.
// This is only a shortcut: saving still needs a GitHub account with access to the repository.
(function () {
  var tag = document.currentScript, user;
  try { user = JSON.parse(localStorage.getItem('sveltia-cms.user')); } catch (e) { return; }
  if (!user || !user.token) return;
  var link = document.createElement('a');
  link.className = 'edit-page btn btn-gold btn-sm';
  link.href = tag.dataset.editor;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = '✏️ Edit this page';
  document.body.appendChild(link);
})();
