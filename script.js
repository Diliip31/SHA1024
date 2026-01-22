async function hashFile() {
    const fileInput = document.getElementById("fileInput");
    const output = document.getElementById("output");

    if (fileInput.files.length === 0) {
        alert("Please select a file first.");
        return;
    }

    const file = fileInput.files[0];
    const buffer = await file.arrayBuffer();

    // Compute 4 x SHA-256 to simulate 1024-bit hash
    const h1 = await crypto.subtle.digest("SHA-256", buffer);
    const h2 = await crypto.subtle.digest("SHA-256", concatBuffers(buffer, new TextEncoder().encode("A")));
    const h3 = await crypto.subtle.digest("SHA-256", concatBuffers(buffer, new TextEncoder().encode("B")));
    const h4 = await crypto.subtle.digest("SHA-256", concatBuffers(buffer, new TextEncoder().encode("C")));

    const hash = toHex(h1) + toHex(h2) + toHex(h3) + toHex(h4);

    output.value = hash;
}

function concatBuffers(buf1, buf2) {
    const tmp = new Uint8Array(buf1.byteLength + buf2.byteLength);
    tmp.set(new Uint8Array(buf1), 0);
    tmp.set(new Uint8Array(buf2), buf1.byteLength);
    return tmp.buffer;
}

function toHex(buffer) {
    return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}
