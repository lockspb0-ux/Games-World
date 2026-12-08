let tokenClient;

window.onload = function () {
    tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: "469256459088-77mf9tno6dgk5fl1pl8sjs83nklchjsa.apps.googleusercontent.com",
        scope: "openid email profile",
        callback: handleToken
    });
};

document.getElementById("signInBtn").addEventListener("click", function () {
    tokenClient.requestAccessToken();
});

async function handleToken(response) {
    if (response.error) {
        console.log("حصل خطأ:", response.error);
        return;
    }

    const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: "Bearer " + response.access_token }
    });
    const user = await res.json();

    const btn = document.getElementById("signInBtn");
    btn.innerHTML = '<img src="' + user.picture + '" alt="' + user.name + '" referrerpolicy="no-referrer">';
    btn.title = user.name;
    btn.classList.add("signed-in");
}



const menuBtn = document.getElementById("menuBtn");
const panel = document.getElementById("settingsPanel");
const bgColor = document.getElementById("bgColor");

// فتح وقفل المستطيل
menuBtn.addEventListener("click", function () {
    panel.classList.toggle("open");
});

// تغيير لون الخلفية
bgColor.addEventListener("input", function () {
    document.documentElement.style.setProperty("--bg", bgColor.value);
    localStorage.setItem("bg", bgColor.value);
});

// استرجاع اللون المحفوظ لما الصفحة تفتح
const saved = localStorage.getItem("bg");
if (saved) {
    document.documentElement.style.setProperty("--bg", saved);
    bgColor.value = saved;
}