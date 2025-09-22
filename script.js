document.addEventListener('DOMContentLoaded', () => {
    const mainButtons = document.querySelectorAll('.main-button');
    const optionButtons = document.querySelectorAll('.option-button');
    const cards = document.querySelectorAll('.card');
    let audio = new Audio();
    let currentPlayingButton = null;

    // Λειτουργία για το κουμπί ακρόασης
    mainButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Έλεγχος αν το ίδιο κουμπί παίζεται ήδη
            if (currentPlayingButton === button) {
                audio.pause();
                audio.currentTime = 0;
                button.classList.remove('active');
                currentPlayingButton = null;
                return;
            }

            // Αφαίρεση ενεργών πλαισίων από όλες τις καρτέλες και κουμπιά
            cards.forEach(card => card.classList.remove('active'));
            optionButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('wrong');
            });
            
            // Προσθήκη ενεργού πλαισίου στην τρέχουσα καρτέλα
            const parentCard = button.closest('.card');
            parentCard.classList.add('active');

            // Σταματάει τον τρέχοντα ήχο από οποιοδήποτε άλλο κουμπί
            if (audio.src) {
                audio.pause();
                audio.currentTime = 0;
            }
            if (currentPlayingButton) {
                currentPlayingButton.classList.remove('active');
            }

            const soundFile = button.getAttribute('data-sound');
            audio = new Audio(soundFile);
            audio.play().catch(error => {
                console.error("Error playing sound:", error);
            });

            // Προσθέτει το πλαίσιο στο κουμπί
            button.classList.add('active');
            currentPlayingButton = button;
            
            // Αφαιρεί το πλαίσιο μόλις τελειώσει ο ήχος
            audio.onended = () => {
                button.classList.remove('active');
                currentPlayingButton = null;
            };
        });
    });

    // Λειτουργία για τα κουμπιά επιλογής
    optionButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Έλεγχος αν το ίδιο κουμπί παίζεται ήδη
            if (currentPlayingButton === button) {
                audio.pause();
                audio.currentTime = 0;
                button.classList.remove('active');
                button.classList.remove('wrong');
                currentPlayingButton = null;
                return;
            }

            // Αφαίρεση ενεργών πλαισίων από όλες τις καρτέλες
            cards.forEach(card => card.classList.remove('active'));

            // Προσθήκη ενεργού πλαισίου στην τρέχουσα καρτέλα
            const parentCard = button.closest('.card');
            parentCard.classList.add('active');

            // Σταματάει τον τυχόν ήχο που παίζει από άλλο κουμπί
            if (audio.src) {
                audio.pause();
                audio.currentTime = 0;
            }
            if (currentPlayingButton) {
                currentPlayingButton.classList.remove('active');
            }
            // Αφαιρεί το κόκκινο χρώμα από το προηγούμενο κουμπί, αν υπάρχει
            optionButtons.forEach(btn => btn.classList.remove('wrong'));

            // Παίζει τον ήχο της επιλογής
            const soundFile = button.getAttribute('data-sound');
            audio = new Audio(soundFile);
            audio.play().catch(error => {
                console.error("Error playing sound:", error);
            });

            // Προσθέτει το πλαίσιο στο κουμπί
            button.classList.add('active');
            currentPlayingButton = button;

            // Αφαιρεί το πλαίσιο και το κόκκινο χρώμα μόλις τελειώσει ο ήχος
            audio.onended = () => {
                button.classList.remove('active');
                button.classList.remove('wrong');
                currentPlayingButton = null;
            };

            // Ελέγχει αν η επιλογή είναι σωστή και αλλάζει το χρώμα του κουμπιού
            if (!button.classList.contains('correct')) {
                button.classList.add('wrong');
            }
        });
    });
});