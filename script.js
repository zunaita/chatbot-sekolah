function sendMessage() {

    const input = document.getElementById("userInput");

    const chatBox = document.getElementById("chatBox");

    const userText = input.value.trim();

    if (userText === "") {
        return;
    }

    // Menampilkan pertanyaan pengguna
    chatBox.innerHTML += `
        <div class="user-message">
            ${userText}
        </div>
    `;

    // Mengubah teks menjadi huruf kecil
    const question = userText.toLowerCase();

    let answer = "";

    // Logika chatbot
    if (question.includes("halo")) {

        answer = "Halo! Senang bisa membantu 😊";

    } else if (question.includes("nama")) {

        answer = "Saya adalah Chatbot Informasi Sekolah.";

    } else if (question.includes("jadwal")) {

        answer = "Informasi jadwal sekolah dapat dilihat pada bagian jadwal.";

    } else if (question.includes("guru")) {

        answer = "Informasi guru dapat dilihat pada menu data guru.";

    } else if (question.includes("terima kasih")) {

        answer = "Sama-sama! 😊";

    } else if (question.includes("perpustakaan")) {

    answer = "Perpustakaan berada di lantai 1.";

    }else {

        answer = "Maaf, saya belum memahami pertanyaan tersebut.";

    }

    // Menampilkan jawaban chatbot
    chatBox.innerHTML += `
        <div class="bot-message">
            ${answer}
        </div>
    `;

    // Mengosongkan input
    input.value = "";

    // Scroll ke bagian paling bawah
    chatBox.scrollTop = chatBox.scrollHeight;
}