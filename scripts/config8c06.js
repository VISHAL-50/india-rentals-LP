(function () {
    "use strict";

    var firebaseConfig = {
        apiKey: "AIzaSyAYaapYNFYyaYdMjSPvWATNJWlmADVMMP4",
        authDomain: "business-labs.firebaseapp.com",
        projectId: "business-labs",
        storageBucket: "business-labs.firebasestorage.app",
        messagingSenderId: "236065431433",
        appId: "1:236065431433:web:bc293dede0e88eef8a8b58",
        measurementId: "G-F07DNBNQW4",
    };

    var app = null;
    var db = null;
    var leadsCollectionName = "India-rentalz-leads";
    var landingPageId = "enterprise-rentals-1";
    var landingPagePaths = ["/enterprise-rentals-1/", "/enterprise-rentals-1/index.html"];
    var initError = null;

    try {
        if (typeof firebase === "undefined" || !firebase.initializeApp) {
            throw new Error("Firebase SDK not loaded");
        }
        app = firebase.apps && firebase.apps.length
            ? firebase.app()
            : firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
    } catch (e) {
        initError = e;
        console.error("Firebase init failed:", e);
    }

    function getQueryParams() {
        return new URLSearchParams(window.location.search);
    }

    function getTrackingParams() {
        var params = getQueryParams();
        var keys = [
            "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
            "utm_id", "gclid", "fbclid", "msclkid", "ttclid", "li_fat_id",
        ];
        return keys.reduce(function (acc, key) {
            var value = params.get(key);
            if (value) acc[key] = value;
            return acc;
        }, {});
    }

    function getAllQueryParams() {
        var params = getQueryParams();
        var result = {};
        params.forEach(function (value, key) {
            result[key] = value;
        });
        return result;
    }

    function getPageContext() {
        return {
            currentUrl: window.location.href,
            path: window.location.pathname,
            queryString: window.location.search || "",
            hash: window.location.hash || "",
            pageTitle: document.title,
            referrer: document.referrer || "",
            userAgent: navigator.userAgent,
            queryParams: getAllQueryParams(),
            tracking: getTrackingParams(),
        };
    }

    async function submitLead(formPayload) {
        if (!db) {
            throw new Error(initError ? "Firebase init failed: " + initError.message : "Firebase not initialized");
        }
        var docRef = await db.collection(leadsCollectionName).add(Object.assign({}, formPayload, {
            pageContext: getPageContext(),
            landingPageId: landingPageId,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            submittedAtIso: new Date().toISOString(),
        }));
        return docRef.id;
    }

    function generateOtp() {
        return Math.floor(10000 + Math.random() * 90000).toString();
    }

    async function submitLeadWithOtp(formPayload, otp) {
        if (!db) {
            throw new Error(initError ? "Firebase init failed: " + initError.message : "Firebase not initialized");
        }
        var docRef = await db.collection(leadsCollectionName).add(Object.assign({}, formPayload, {
            pageContext: getPageContext(),
            landingPageId: landingPageId,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            submittedAtIso: new Date().toISOString(),
            otp: otp,
            leadStatus: "pending",
        }));
        return docRef.id;
    }

    async function sendOtp(recipient, otp) {
        var response = await fetch("https://busniesslab-server.onrender.com/api/sms/send-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ otp: otp, recipient: recipient }),
        });
        var data = await response.json();
        if (!data.success) throw new Error(data.message || "Failed to send OTP");
        return data;
    }

    async function verifyOtp(docId, userOtp) {
        if (!db) throw new Error("Firebase not initialized");
        var doc = await db.collection(leadsCollectionName).doc(docId).get();
        if (!doc.exists) throw new Error("Session expired. Please submit again.");
        var data = doc.data();
        if (data.leadStatus === "verified") return true;
        if (data.otp !== userOtp) throw new Error("Invalid OTP. Please try again.");
        await db.collection(leadsCollectionName).doc(docId).update({
            leadStatus: "verified",
            verifiedAt: firebase.firestore.FieldValue.serverTimestamp(),
        });
        return true;
    }

    async function resendOtp(docId) {
        if (!db) throw new Error("Firebase not initialized");
        var doc = await db.collection(leadsCollectionName).doc(docId).get();
        if (!doc.exists) throw new Error("Session expired. Please submit again.");
        var data = doc.data();
        await sendOtp(getRecipientNumber(data.mobile), data.otp);
    }

    function getRecipientNumber(mobile) {
        var digits = mobile.replace(/\D/g, "");
        var last10 = digits.slice(-10);
        return "91" + last10;
    }

    window.firebaseLeadStore = {
        app: app,
        db: db,
        leadsCollectionName: leadsCollectionName,
        landingPageId: landingPageId,
        landingPagePaths: landingPagePaths,
        submitLead: submitLead,
        submitLeadWithOtp: submitLeadWithOtp,
        generateOtp: generateOtp,
        sendOtp: sendOtp,
        verifyOtp: verifyOtp,
        resendOtp: resendOtp,
        getRecipientNumber: getRecipientNumber,
        initError: initError,
    };

    window.firebaseLeadStoreReady = Promise.resolve(window.firebaseLeadStore);
    window.dispatchEvent(new CustomEvent("firebaseLeadStoreReady", {
        detail: window.firebaseLeadStore,
    }));
})();
