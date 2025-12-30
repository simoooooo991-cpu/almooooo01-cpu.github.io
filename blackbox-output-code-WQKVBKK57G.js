// تحميل الإعلانات من localStorage
function loadAnnouncements() {
    const announcements = JSON.parse(localStorage.getItem('announcements')) || [];
    const container = document.getElementById('announcements');
    if (!container) return; // إذا لم يكن في index.html

    container.innerHTML = '';
    announcements.forEach((ann, index) => {
        const div = document.createElement('div');
        div.className = 'announcement';
        div.innerHTML = `
            <img src="${ann.images[0]}" alt="صورة الإعلان">
            <h3>${ann.title}</h3>
            <p><strong>الثمن:</strong> ${ann.price} درهم</p>
            <p>${ann.description}</p>
            <a href="https://wa.me/${ann.phone.replace('+', '')}" class="btn btn-whatsapp" target="_blank">اتصل عبر WhatsApp</a>
            <a href="edit.html?id=${index}" class="btn btn-edit">تعديل</a>
            <button class="btn btn-delete" onclick="deleteAnnouncement(${index})">حذف</button>
        `;
        container.appendChild(div);
    });
}

// إضافة إعلان جديد
function addAnnouncement(event) {
    event.preventDefault();
    const title = document.getElementById('title').value;
    const price = document.getElementById('price').value;
    const description = document.getElementById('description').value;
    const phone = document.getElementById('phone').value;
    const files = document.getElementById('images').files;

    const images = [];
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            images.push(e.target.result);
            if (images.length === files.length) {
                const announcements = JSON.parse(localStorage.getItem('announcements')) || [];
                announcements.push({ title, price, description, phone, images });
                localStorage.setItem('announcements', JSON.stringify(announcements));
                window.location.href = 'index.html';
            }
        };
        reader.readAsDataURL(file);
    }
}

// حذف إعلان
function deleteAnnouncement(index) {
    if (confirm('هل أنت متأكد من حذف هذا الإعلان؟')) {
        const announcements = JSON.parse(localStorage.getItem('announcements')) || [];
        announcements.splice(index, 1);
        localStorage.setItem('announcements', JSON.stringify(announcements));
        loadAnnouncements();
    }
}

// تحميل بيانات الإعلان للتعديل
function loadEditForm() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id !== null) {
        const announcements = JSON.parse(localStorage.getItem('announcements')) || [];
        const ann = announcements[id];
        if (ann) {
            document.getElementById('title').value = ann.title;
            document.getElementById('price').value = ann.price;
            document.getElementById('description').value = ann.description;
            document.getElementById('phone').value = ann.phone;
        }
    }
}

// حفظ التعديلات
function editAnnouncement(event) {
    event.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id !== null) {
        const announcements = JSON.parse(localStorage.getItem('announcements')) || [];
        const title = document.getElementById('title').value;
        const price = document.getElementById('price').value;
        const description = document.getElementById('description').value;
        const phone = document.getElementById('phone').value;
        const files = document.getElementById('images').files;

        if (files.length > 0) {
            const images = [];
            for (let file of files) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    images.push(e.target.result);
                    if (images.length === files.length) {
                        announcements[id] = { title, price, description, phone, images };
                        localStorage.setItem('announcements', JSON.stringify(announcements));
                        window.location.href = 'index.html';
                    }
                };
                reader.readAsDataURL(file);
            }
        } else {
            announcements[id] = { ...announcements[id], title, price, description, phone };
            localStorage.setItem('announcements', JSON.stringify(announcements));
            window.location.href = 'index.html';
        }
    }
}

// ربط الأحداث
document.addEventListener('DOMContentLoaded', function() {
    loadAnnouncements();
    const addForm = document.getElementById('add-form');
    if (addForm) addForm.addEventListener('submit', addAnnouncement);

    const editForm = document.getElementById('edit-form');
    if (editForm) {
        loadEditForm();
        editForm.addEventListener('submit', editAnnouncement);
    }
});