// ==========================================
// SAFELINK - MAIN APPLICATION JAVASCRIPT
// ==========================================


// ==========================================
// EMERGENCY CONTACT SYSTEM
// ==========================================

// Get HTML elements
const contactModal = document.getElementById("contactModal");
const addContactBtn = document.getElementById("addContactBtn");
const addFirstContact = document.getElementById("addFirstContact");
const closeModal = document.getElementById("closeModal");
const contactForm = document.getElementById("contactForm");
const contactsContainer = document.getElementById("contactsContainer");


// Get saved contacts
let emergencyContacts =
    JSON.parse(localStorage.getItem("safeLinkContacts")) || [];


// ==========================================
// OPEN CONTACT MODAL
// ==========================================

function openContactModal() {

    if (contactModal) {
        contactModal.classList.add("active");
    }

}


// ==========================================
// CLOSE CONTACT MODAL
// ==========================================

function closeContactModal() {

    if (contactModal) {
        contactModal.classList.remove("active");
    }

}


// ==========================================
// CONTACT BUTTON EVENTS
// ==========================================

if (addContactBtn) {

    addContactBtn.addEventListener(
        "click",
        openContactModal
    );

}


if (addFirstContact) {

    addFirstContact.addEventListener(
        "click",
        openContactModal
    );

}


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeContactModal
    );

}


// Close modal by clicking outside
if (contactModal) {

    contactModal.addEventListener(
        "click",
        function (event) {

            if (event.target === contactModal) {
                closeContactModal();
            }

        }
    );

}


// ==========================================
// ADD CONTACT
// ==========================================

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document.getElementById("contactName").value.trim();

            const phone =
                document.getElementById("contactPhone").value.trim();


            if (name === "" || phone === "") {

                alert(
                    "Please enter both name and phone number."
                );

                return;
            }


            const contact = {

                id: Date.now(),

                name: name,

                phone: phone

            };


            emergencyContacts.push(contact);

            saveContacts();

            displayContacts();

            contactForm.reset();

            closeContactModal();

        }
    );

}


// ==========================================
// SAVE CONTACTS
// ==========================================

function saveContacts() {

    localStorage.setItem(
        "safeLinkContacts",
        JSON.stringify(emergencyContacts)
    );

}


// ==========================================
// DISPLAY CONTACTS
// ==========================================

function displayContacts() {

    if (!contactsContainer) {
        return;
    }


    // No contacts
    if (emergencyContacts.length === 0) {

        contactsContainer.innerHTML = `

            <div class="empty-contacts">

                <div>👥</div>

                <h3>No emergency contacts yet</h3>

                <p>
                    Add trusted people who can be contacted
                    during an emergency.
                </p>

                <button
                    class="secondary-btn"
                    id="addFirstContact"
                >
                    Add Your First Contact
                </button>

            </div>

        `;


        const firstContactButton =
            document.getElementById("addFirstContact");


        if (firstContactButton) {

            firstContactButton.addEventListener(
                "click",
                openContactModal
            );

        }

        return;
    }


    // Display contacts
    contactsContainer.innerHTML =
        emergencyContacts
            .map(function (contact) {

                return `

                    <div class="contact-card">

                        <div class="contact-avatar">
                            ${contact.name
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <div class="contact-details">

                            <h3>
                                ${contact.name}
                            </h3>

                            <p>
                                ${contact.phone}
                            </p>

                        </div>

                        <div class="contact-actions">

                            <a
                                href="tel:${contact.phone}"
                                class="call-btn"
                            >
                                📞 Call
                            </a>

                            <button
                                class="delete-btn"
                                onclick="deleteContact(${contact.id})"
                            >
                                🗑️
                            </button>

                        </div>

                    </div>

                `;

            })
            .join("");

}


// ==========================================
// DELETE CONTACT
// ==========================================

function deleteContact(id) {

    const confirmation =
        confirm(
            "Are you sure you want to delete this contact?"
        );


    if (!confirmation) {
        return;
    }


    emergencyContacts =
        emergencyContacts.filter(
            function (contact) {

                return contact.id !== id;

            }
        );


    saveContacts();

    displayContacts();

}


// ==========================================
// LOAD CONTACTS
// ==========================================

displayContacts();



// ==========================================
// LIVE LOCATION SYSTEM
// ==========================================

const locationBtn =
    document.getElementById("locationBtn");

const locationStatus =
    document.getElementById("locationStatus");

const shareLocation =
    document.getElementById("shareLocation");

const openMap =
    document.getElementById("openMap");


// Current location
let currentLocation = null;



// ==========================================
// GET USER LOCATION
// ==========================================

function getUserLocation() {

    if (!navigator.geolocation) {

        alert(
            "Geolocation is not supported by your browser."
        );

        return;
    }


    if (locationStatus) {

        locationStatus.textContent =
            "Detecting your location...";

    }


    if (locationBtn) {

        locationBtn.textContent =
            "📍 Detecting Location...";

    }


    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            currentLocation = {

                latitude: latitude,

                longitude: longitude

            };


            if (locationStatus) {

                locationStatus.textContent =
                    "Location detected successfully";

            }


            if (locationBtn) {

                locationBtn.textContent =
                    "📍 Location Detected ✓";

            }


            const statusDot =
                document.querySelector(".status-dot");


            if (statusDot) {

                statusDot.style.background =
                    "#16a34a";

            }


            console.log(
                "Latitude:",
                latitude
            );


            console.log(
                "Longitude:",
                longitude
            );

        },


        function (error) {

            if (locationBtn) {

                locationBtn.textContent =
                    "📍 Get My Location";

            }


            if (locationStatus) {

                locationStatus.textContent =
                    "Location unavailable";

            }


            switch (error.code) {

                case error.PERMISSION_DENIED:

                    alert(
                        "Location permission was denied. Please allow location access in your browser."
                    );

                    break;


                case error.POSITION_UNAVAILABLE:

                    alert(
                        "Your location could not be determined."
                    );

                    break;


                case error.TIMEOUT:

                    alert(
                        "Location request timed out. Please try again."
                    );

                    break;


                default:

                    alert(
                        "An unknown location error occurred."
                    );

            }

        }

    );

}


// ==========================================
// LOCATION BUTTON
// ==========================================

if (locationBtn) {

    locationBtn.addEventListener(
        "click",
        getUserLocation
    );

}



// ==========================================
// OPEN GOOGLE MAPS
// ==========================================

function openGoogleMaps() {

    if (!currentLocation) {

        alert(
            "Please detect your location first."
        );

        return;
    }


    const latitude =
        currentLocation.latitude;

    const longitude =
        currentLocation.longitude;


    const mapURL =
        `https://www.google.com/maps?q=${latitude},${longitude}`;


    window.open(
        mapURL,
        "_blank"
    );

}


// ==========================================
// OPEN MAP BUTTON
// ==========================================

if (openMap) {

    openMap.addEventListener(
        "click",
        openGoogleMaps
    );

}



// ==========================================
// SHARE LOCATION
// ==========================================

async function shareCurrentLocation() {

    if (!currentLocation) {

        alert(
            "Please detect your location first."
        );

        return;
    }


    const latitude =
        currentLocation.latitude;

    const longitude =
        currentLocation.longitude;


    const mapURL =
        `https://www.google.com/maps?q=${latitude},${longitude}`;


    const shareText =
        `My current location: ${mapURL}`;


    // Web Share API
    if (navigator.share) {

        try {

            await navigator.share({

                title:
                    "My SafeLink Location",

                text:
                    shareText,

                url:
                    mapURL

            });

        }

        catch (error) {

            console.log(
                "Share cancelled."
            );

        }

    }

    // Clipboard fallback
    else {

        try {

            await navigator.clipboard.writeText(
                mapURL
            );


            alert(
                "Location link copied to clipboard!"
            );

        }

        catch (error) {

            alert(
                "Unable to share location."
            );

        }

    }

}


// ==========================================
// SHARE LOCATION BUTTON
// ==========================================

if (shareLocation) {

    shareLocation.addEventListener(
        "click",
        shareCurrentLocation
    );

}



// ==========================================
// EMERGENCY MODE
// ==========================================

const emergencyOverlay =
    document.getElementById("emergencyOverlay");

const emergencyBtn =
    document.getElementById("emergencyBtn");

const navEmergencyBtn =
    document.getElementById("navEmergencyBtn");

const cancelEmergencyBtn =
    document.getElementById("cancelEmergencyBtn");

const emergencyShareBtn =
    document.getElementById("emergencyShareBtn");

const emergencyMapBtn =
    document.getElementById("emergencyMapBtn");

const emergencyLocationStatus =
    document.getElementById(
        "emergencyLocationStatus"
    );

const emergencyContactsList =
    document.getElementById(
        "emergencyContactsList"
    );



// ==========================================
// LOAD SAFETY PROFILE
// ==========================================

function loadEmergencyProfile() {

    try {

        const savedProfile =
            localStorage.getItem("safeLinkProfile");


        if (!savedProfile) {
            return;
        }


        const profile =
            JSON.parse(savedProfile);


        const profileName =
            document.getElementById(
                "emergencyProfileName"
            );


        const profileBlood =
            document.getElementById(
                "emergencyProfileBlood"
            );


        const profileMedical =
            document.getElementById(
                "emergencyProfileMedical"
            );


        const profileAllergies =
            document.getElementById(
                "emergencyProfileAllergies"
            );


        if (profileName) {

            profileName.textContent =
                profile.fullName ||
                "Not added";

        }


        if (profileBlood) {

            profileBlood.textContent =
                profile.bloodGroup ||
                "Not added";

        }


        if (profileMedical) {

            profileMedical.textContent =
                profile.medicalInfo ||
                "Not added";

        }


        if (profileAllergies) {

            profileAllergies.textContent =
                profile.allergies ||
                "None added";

        }

    }

    catch (error) {

        console.error(
            "Could not load emergency profile:",
            error
        );

    }

}



// ==========================================
// ACTIVATE EMERGENCY MODE
// ==========================================

function activateEmergencyMode() {

    if (!emergencyOverlay) {
        return;
    }


    // Open emergency overlay
    emergencyOverlay.classList.add("active");


    document.body.style.overflow =
        "hidden";


    // Load Safety Profile
    loadEmergencyProfile();


    // Load trusted contacts
    loadEmergencyContacts();


    // Location status
    if (emergencyLocationStatus) {

        emergencyLocationStatus.textContent =
            "Detecting your location...";

    }


    // Detect location
    getUserLocationForEmergency();

}



// ==========================================
// CLOSE EMERGENCY MODE
// ==========================================

function closeEmergencyMode() {

    if (emergencyOverlay) {

        emergencyOverlay.classList.remove(
            "active"
        );

    }


    document.body.style.overflow =
        "";

}



// ==========================================
// EMERGENCY LOCATION
// ==========================================

function getUserLocationForEmergency() {

    if (!navigator.geolocation) {

        if (emergencyLocationStatus) {

            emergencyLocationStatus.textContent =
                "Location is not supported by this browser.";

        }

        return;
    }


    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            currentLocation = {

                latitude: latitude,

                longitude: longitude

            };


            if (emergencyLocationStatus) {

                emergencyLocationStatus.textContent =
                    "Your location has been detected and is ready to share.";

            }

        },


        function (error) {

            console.log(
                "Emergency location error:",
                error
            );


            if (emergencyLocationStatus) {

                emergencyLocationStatus.textContent =
                    "Location unavailable. You can try again from the dashboard.";

            }

        }

    );

}



// ==========================================
// LOAD EMERGENCY CONTACTS
// ==========================================

function loadEmergencyContacts() {

    if (!emergencyContactsList) {
        return;
    }


    // No contacts
    if (emergencyContacts.length === 0) {

        emergencyContactsList.innerHTML = `

            <div class="emergency-contact">

                <div class="emergency-contact-avatar">
                    ?
                </div>

                <div class="emergency-contact-details">

                    <strong>
                        No contacts saved
                    </strong>

                    <small>
                        Add trusted contacts from the dashboard.
                    </small>

                </div>

            </div>

        `;

        return;
    }


    // Display contacts
    emergencyContactsList.innerHTML =
        emergencyContacts
            .map(function (contact) {

                return `

                    <div class="emergency-contact">

                        <div class="emergency-contact-avatar">
                            ${contact.name
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <div class="emergency-contact-details">

                            <strong>
                                ${contact.name}
                            </strong>

                            <small>
                                ${contact.phone}
                            </small>

                        </div>

                        <a
                            href="tel:${contact.phone}"
                            class="emergency-contact-call"
                        >
                            📞 Call
                        </a>

                    </div>

                `;

            })
            .join("");

}



// ==========================================
// EMERGENCY BUTTON EVENTS
// ==========================================

if (emergencyBtn) {

    emergencyBtn.addEventListener(
        "click",
        activateEmergencyMode
    );

}


if (navEmergencyBtn) {

    navEmergencyBtn.addEventListener(
        "click",
        activateEmergencyMode
    );

}


if (cancelEmergencyBtn) {

    cancelEmergencyBtn.addEventListener(
        "click",
        closeEmergencyMode
    );

}



// ==========================================
// EMERGENCY SHARE
// ==========================================

if (emergencyShareBtn) {

    emergencyShareBtn.addEventListener(
        "click",
        shareCurrentLocation
    );

}



// ==========================================
// EMERGENCY MAP
// ==========================================

if (emergencyMapBtn) {

    emergencyMapBtn.addEventListener(
        "click",
        openGoogleMaps
    );

}



// ==========================================
// EMERGENCY SOS
// ==========================================

function triggerSOS() {

    const confirmSOS =
        confirm(
            "🚨 EMERGENCY SOS\n\nAre you sure you want to activate Emergency Mode?"
        );


    if (!confirmSOS) {
        return;
    }


    // Activate Emergency Mode
    activateEmergencyMode();


    // Update SOS status
    const sosStatus =
        document.getElementById(
            "sosStatus"
        );


    if (sosStatus) {

        sosStatus.textContent =
            "🚨 Emergency Mode Activated";

    }

}



// ==========================================
// LOAD SAFETY PROFILE ON DASHBOARD
// ==========================================

function loadDashboardProfile() {

    try {

        const savedProfile =
            localStorage.getItem(
                "safeLinkProfile"
            );


        if (!savedProfile) {
            return;
        }


        const profile =
            JSON.parse(savedProfile);


        const userName =
            document.getElementById(
                "userName"
            );


        const dashboardBloodGroup =
            document.getElementById(
                "bloodGroup"
            );


        const medicalInfo =
            document.getElementById(
                "medicalInfo"
            );


        if (userName) {

            userName.textContent =
                profile.fullName ||
                "Not added";

        }


        if (dashboardBloodGroup) {

            dashboardBloodGroup.textContent =
                profile.bloodGroup ||
                "Not added";

        }


        if (medicalInfo) {

            medicalInfo.textContent =
                profile.medicalInfo ||
                profile.allergies ||
                "Not added";

        }

    }

    catch (error) {

        console.error(
            "Could not load Safety Profile:",
            error
        );

    }

}



// ==========================================
// LOAD PROFILE WHEN DASHBOARD OPENS
// ==========================================

loadDashboardProfile();



// ==========================================
// EDIT SAFETY PROFILE
// ==========================================

const editInfoBtn =
    document.getElementById(
        "editInfoBtn"
    );


if (editInfoBtn) {

    editInfoBtn.addEventListener(
        "click",
        function () {

            window.location.href =
                "profile.html";

        }
    );

}