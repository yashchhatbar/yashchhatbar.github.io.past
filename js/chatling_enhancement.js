/**
 * Chatling Enhancements
 * Reset chat on refresh + auto-open chatbot
 */

(function () {

    /* -----------------------------
       RESET CHAT SESSION
    ----------------------------- */

    function resetChat() {
        try {

            Object.keys(localStorage).forEach(function (key) {
                if (key.startsWith("chtl")) {
                    localStorage.removeItem(key);
                }
            });

        } catch (e) {
            console.warn("Chat reset failed:", e);
        }
    }

    /* Run immediately BEFORE widget loads */
    resetChat();


    /* -----------------------------
       AUTO OPEN CHATBOT
    ----------------------------- */

    function autoOpenChat() {

        const delay = 3000;

        setTimeout(function () {

            const widget = document.querySelector('[id^="chtl-widget"]');

            if (widget && !sessionStorage.getItem("chatAutoOpened")) {

                widget.click();
                sessionStorage.setItem("chatAutoOpened", "true");

            }

        }, delay);

    }

    window.addEventListener("load", autoOpenChat);


    /* -----------------------------
       MANUAL RESET FUNCTION
    ----------------------------- */

    window.startNewChat = function () {

        Object.keys(localStorage).forEach(function (key) {
            if (key.startsWith("chtl")) {
                localStorage.removeItem(key);
            }
        });

        sessionStorage.removeItem("chatAutoOpened");

        location.reload();

    };

})();
