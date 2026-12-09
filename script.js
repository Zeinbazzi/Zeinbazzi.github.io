// Hide the gallery message once photographs have been added.
const gallery = document.getElementById('gallery-items');
const emptyMessage = document.getElementById('gallery-empty');
if (gallery && emptyMessage) {
    emptyMessage.hidden = gallery.querySelector('figure, img') !== null;
}
