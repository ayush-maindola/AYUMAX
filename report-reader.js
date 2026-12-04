
const reportInput = document.getElementById("report-file");
const fileName = document.getElementById("file-name");
const analyzeBtn = document.getElementById("analyze-report-btn");
const reportResult = document.getElementById("report-result");
const reportAnalysis = document.getElementById("report-analysis");

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const allowedExtensions = ["pdf", "jpg", "jpeg", "png"];

reportInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) {
        fileName.textContent = "No file selected";
        analyzeBtn.disabled = true;
        return;
    }

    const extension = file.name.split(".").pop().toLowerCase();

    // Check file format
    if (!allowedExtensions.includes(extension)) {
        alert("Please select a PDF, JPG or PNG file.");
        this.value = "";
        fileName.textContent = "Invalid file format";
        analyzeBtn.disabled = true;
        return;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
        alert("File size must not exceed 10 MB.");
        this.value = "";
        fileName.textContent = "File is too large";
        analyzeBtn.disabled = true;
        return;
    }

    // Valid file
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);

    fileName.textContent = `${file.name} (${sizeMB} MB)`;

    analyzeBtn.disabled = false;
});


analyzeBtn.addEventListener("click", async function () {
    const file = reportInput.files[0];

    if (!file) {
        fileName.textContent = "Please select a report first.";
        return;
    }

    const formData = new FormData();
    formData.append("report", file);

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing report...";

    reportResult.hidden = true;

    try {
        const response = await fetch(`${window.API_URL}/upload-report`, {
            method: "POST",
            credentials: "include",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed");
        }

        reportAnalysis.textContent = data.analysis;
        reportResult.hidden = false;
        reportAnalysis.style.whiteSpace = "pre-wrap";
        reportAnalysis.style.lineHeight = "1.7";

        fileName.textContent = "Report analyzed successfully!";

        reportResult.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        fileName.textContent = error.message;
        console.error("Report analysis error:", error);

    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze My Report";
    }
});



