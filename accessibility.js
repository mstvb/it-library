(function(){

    function applyZoom(value){

        const zoom = Number(value);

        document.documentElement.style.fontSize =
            ((zoom / 100) * 16) + "px";

    }

    function clearProfiles(){

        document.body.classList.remove(

            "theme-high-contrast",
            "theme-dark",
            "theme-yellow-black",

            "theme-grayscale",

            "theme-protanopia",
            "theme-deuteranopia",
            "theme-tritanopia"

        );

    }

    function applyProfile(profile){

        clearProfiles();

        if(
            profile &&
            profile !== "standard"
        ){

            document.body.classList.add(
                "theme-" + profile
            );

        }

    }

    function applyDyslexia(enabled){

        document.body.classList.toggle(
            "dyslexia",
            enabled
        );

    }

    function applyCursor(enabled){

        document.body.classList.toggle(
            "large-cursor",
            enabled
        );

    }

    function createReadingGuide(){

        let guide =
            document.getElementById(
                "readingGuideLine"
            );

        if(guide){
            return;
        }

        guide =
            document.createElement("div");

        guide.id =
            "readingGuideLine";

        guide.className =
            "reading-guide";

        document.body.appendChild(
            guide
        );

        document.addEventListener(
            "mousemove",

            function(e){

                if(
                    localStorage.getItem(
                        "readingGuide"
                    ) === "true"
                ){

                    guide.style.display =
                        "block";

                    guide.style.top =
                        e.clientY + "px";

                }
                else{

                    guide.style.display =
                        "none";

                }

            }

        );

    }

    function applySettings(){

        const zoom =
            localStorage.getItem(
                "zoomLevel"
            );

        const profile =
            localStorage.getItem(
                "visionProfile"
            ) || "standard";

        const dyslexia =
            localStorage.getItem(
                "dyslexia"
            ) === "true";

        const cursor =
            localStorage.getItem(
                "cursor"
            ) === "true";

        if(zoom){

            applyZoom(
                zoom
            );

        }

        applyProfile(
            profile
        );

        applyDyslexia(
            dyslexia
        );

        applyCursor(
            cursor
        );

    }

    createReadingGuide();

    if(
        document.readyState ===
        "loading"
    ){

        document.addEventListener(
            "DOMContentLoaded",
            applySettings
        );

    }else{

        applySettings();

    }

    window.addEventListener(
        "storage",
        applySettings
    );

})();