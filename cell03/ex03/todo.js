function addItem() {
    var text = document.getElementById('objective').value.trim();
    if (text.length > 0) {
      var time = new Date().getTime();
      var id = 'obj' + time;
      setCookie(id, encodeURIComponent(text));
      addListItem(id, text);
      document.getElementById('objective').value = '';
    }
  }
  
  function enter(e, input) {
    var code = (e.keyCode ? e.keyCode : e.which);
    if (code == 13) {
      addItem();
    }
  }
  
  function setCookie(sName, sValue) {
    var date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    document.cookie = sName + '=' + sValue + '; expires=' + date.toUTCString() + '; path=/';
  }
  
  function unsetCookie(sName) {
    document.cookie = sName + '=; expires=Fri, 31 Dec 1999 23:59:59 GMT; path=/';
  }
  
  function checkForObjectives() {
    var cookies = document.cookie.split('; ');
    cookies.sort(); // optional, helps to keep order consistent
    for (var i = 0; i < cookies.length; i++) {
      var part = cookies[i].split('=');
      if (part[0].indexOf('obj') === 0) {
        try {
          addListItem(part[0], decodeURIComponent(part[1]));
        } catch (error) {
          console.log('Error decoding:', part[1]);
        }
      }
    }
  }
  
  function addListItem(id, text) {
    var list = document.getElementById('list');
    var li = document.createElement('li');
    li.id = id;
    li.innerHTML = text + ' <button onclick="deleteItem(\'' + id + '\')">X</button>';
    list.prepend(li);
  }
  
  function deleteItem(id) {
    if (confirm("Are you  sure ?")) {
      var el = document.getElementById(id);
      if (el) el.remove(); // fully remove from DOM
      unsetCookie(id);
    }
  }
  