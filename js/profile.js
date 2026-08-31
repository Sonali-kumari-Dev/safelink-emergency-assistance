// ==========================================
// SAFELINK - SAFETY PROFILE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const form =
        document.getElementById("safetyProfileForm");

    const successMessage =
        document.getElementById("profileSuccess");


    // Check if form exists
    if (!form) {

        console.error(
            "Safety Profile form was not found."
        );

        return;
    }


    // All profile fields
    const fields = [

        "fullName",

        "bloodGroup",

        "contactName",

        "contactNumber",

        "allergies",

        "medicalInfo",

        "address",

        "emergencyNotes"

    ];


    // ==========================================
    // LOAD SAVED PROFILE
    // ==========================================

    function loadSafetyProfile() {

        const savedProfile =
            localStorage.getItem(
                "safeLinkProfile"
            );


        if (!savedProfile) {
            return;
        }


        try {

            const profile =
                JSON.parse(savedProfile);


            fields.forEach(function (id) {

                const field =
                    document.getElementById(id);


                if (field) {

                    field.value =
                        profile[id] || "";

                }

            });

        }

        catch (error) {

            console.error(
                "Error loading Safety Profile:",
                error
            );

        }

    }


    // ==========================================
    // SAVE PROFILE
    // ==========================================

    form.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            console.log(
                "Save Safety Profile button clicked."
            );


            const profile = {};


            // Collect all fields
            fields.forEach(function (id) {

                const field =
                    document.getElementById(id);


                if (field) {

                    profile[id] =
                        field.value.trim();

                }

            });


            // Save to LocalStorage
            try {

                localStorage.setItem(
                    "safeLinkProfile",
                    JSON.stringify(profile)
                );


                console.log(
                    "Safety Profile saved:",
                    profile
                );


                // Show success message
                if (successMessage) {

                    successMessage.style.display =
                        "flex";

                    successMessage.classList.add(
                        "show"
                    );


                    setTimeout(
                        function () {

                            successMessage.style.display =
                                "none";

                            successMessage.classList.remove(
                                "show"
                            );

                        },
                        4000
                    );

                }

                else {

                    alert(
                        "Safety Profile saved successfully!"
                    );

                }

            }

            catch (error) {

                console.error(
                    "Could not save Safety Profile:",
                    error
                );


                alert(
                    "Unable to save the profile. Please try again."
                );

            }

        }
    );


    // ==========================================
    // RESET BUTTON
    // ==========================================

    form.addEventListener(
        "reset",
        function () {

            setTimeout(
                function () {

                    if (successMessage) {

                        successMessage.style.display =
                            "none";

                        successMessage.classList.remove(
                            "show"
                        );

                    }

                },
                0
            );

        }
    );


    // ==========================================
    // LOAD PROFILE WHEN PAGE OPENS
    // ==========================================

    loadSafetyProfile();

});