/**
 * Chatling Enhancements Script
 * -------------------------------------
 * Features:
 * 1. Reset chatbot session on page refresh
 * 2. Auto-open chatbot after delay
 * 3. Prevent repeated auto-open
 * 4. Optional manual reset function
 */

(function () {

    /* ---------------------------
       Reset Chat Session
    --------------------------- */

    function resetChatSession() {
        try {
            localStorage.removeItem("chtl_session");
            localStorage.removeItem("chtl_messages");
        } catch (e) {
            console.warn("Chatling session reset failed:", e);
        }
    }

    /* ---------------------------
       Auto Open Chatbot
    --------------------------- */

    function autoOpenChatbot() {

        const AUTO_OPEN_DELAY = 3000; // 3 seconds

        if (!localStorage.getItem("chatbotOpened")) {

            setTimeout(function () {

                const chatButton = document.querySelector('[id^="chtl-widget"]');

                if (chatButton) {
                    chatButton.click();
                    localStorage.setItem("chatbotOpened", "true");
                }

            }, AUTO_OPEN_DELAY);

        }

    }

    /* ---------------------------
       Manual Reset Function
    --------------------------- */

    window.startNewChat = function () {

        try {
            localStorage.removeItem("chtl_session");
            localStorage.removeItem("chtl_messages");
            localStorage.removeItem("chatbotOpened");

            location.reload();

        } catch (e) {
            console.warn("Manual chat reset failed:", e);
        }

    };

    /* ---------------------------
       Initialize on Page Load
    --------------------------- */

    window.addEventListener("load", function () {

        resetChatSession();
        autoOpenChatbot();

    });

})();
