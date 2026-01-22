// ---------------------------
// 1) Firebase Connection
// ---------------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCz-5mqo_1X_zgUhgjMoV1DshbcLW1DEao",
    authDomain: "robotgreen-d85c3.firebaseapp.com",
    databaseURL: "https://robotgreen-d85c3-default-rtdb.firebaseio.com",
    projectId: "robotgreen-d85c3",
    storageBucket: "robotgreen-d85c3.firebasestorage.app",
    messagingSenderId: "867710694300",
    appId: "1:867710694300:web:f03239b7108cba257c4e59",
    measurementId: "G-KELPN9NZC5"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


// ---------------------------
// 2) Dashboard Live Updates
// ---------------------------

onValue(ref(db, "robot"), (snapshot) => {
    const data = snapshot.val();
    if (!data) return;

    // تحديث البطاقات
    document.getElementById("moisture-level").innerText = data.moisture + "%";
    document.getElementById("robot-status").innerText = data.status;
    document.getElementById("last-action").innerText = data.lastAction;
    document.getElementById("robot-location").innerText = `${data.lat}, ${data.lng}`;
    document.getElementById("can-cut").innerText = data.canCut ? "Yes" : "No";
    document.getElementById("need-water").innerText = data.needWater ? "Yes" : "No";
    document.getElementById("camera-status").innerText = data.cameraStatus;

    // تحديث موقع الروبوت على الخريطة
    if (window.robotMarker && window.map) {
        moveRobotOnMap(data.lat, data.lng);
    }
});


// ---------------------------
// 3) Google Maps
// ---------------------------

window.initMap = function () {
    const center = { lat: 24.7136, lng: 46.6753 };

    // إنشاء الخريطة
    window.map = new google.maps.Map(document.getElementById("googleMap"), {
        zoom: 17,
        center: center,
    });

    // مؤشر الروبوت
    window.robotMarker = new google.maps.Marker({
        position: center,
        map: map,
        title: "Robot Location",
        icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
            scaledSize: new google.maps.Size(40, 40)
        }
    });
};


// ---------------------------
// 4) Move robot on map
// ---------------------------

function moveRobotOnMap(lat, lng) {
    const pos = { lat, lng };

    robotMarker.setPosition(pos);   // نقل المؤشر
    map.setCenter(pos);             // تتبع موقع الروبوت
}