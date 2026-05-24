function readCSV(file, callback) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const text = event.target.result;
        const rows = text.trim().split("\n").map(r => r.split(","));
        callback(rows);
    };
    reader.readAsText(file);
}

function compareCSV() {
    const file1 = document.getElementById("file1").files[0];
    const file2 = document.getElementById("file2").files[0];

    if (!file1 || !file2) {
        alert("Please select both CSV files.");
        return;
    }

    readCSV(file1, rows1 => {
        readCSV(file2, rows2 => {
            const set1 = new Set(rows1.map(r => r.join(",")));
            const set2 = new Set(rows2.map(r => r.join(",")));

            const added = [...set2].filter(x => !set1.has(x));
            const removed = [...set1].filter(x => !set2.has(x));

            document.getElementById("added").textContent = added.join("\n") || "None";
            document.getElementById("removed").textContent = removed.join("\n") || "None";
        });
    });
}
